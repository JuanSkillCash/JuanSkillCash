/* Calendario Economico (dic-2026: sacado de index.html a su propio archivo para reusarlo en Grafico Pro sin
   duplicarlo). Busca sus elementos por id (#calFilters, #calTbody, #eventsCalendarBlock...): si la pagina no los
   tiene, no hace nada. */
    // Calendario Económico propio (reemplaza el iframe de Investing.com) - ver
    // workers/economic-calendar/worker.js para el backend. Rediseño de fuentes 14-nov-2026:
    // Forex Factory para horario/previsión/anterior + los sitios oficiales (y FRED) para el dato
    // "actual" - TradingView se descartó (su endpoint exige la cabecera Origin de su propia
    // página, no se le va a fingir esa cabecera), ya traducido/formateado/coloreado en el JSON.
    (function(){
      var EVENTS_CAL_URL = 'https://skillcash-calendario.juanchodigital86.workers.dev';
      // en el sitio usa el escapeHtml comun; en paginas sin el (Grafico Pro) usa este
      var escapeHtml = typeof window.escapeHtml === 'function' ? window.escapeHtml : function(str){
        return String(str == null ? '' : str).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
      };

      var filtersEl = document.getElementById('calFilters');
      var bannerEl = document.getElementById('calBanner');
      var skelEl = document.getElementById('calSkeleton');
      var errorEl = document.getElementById('calError');
      var retryBtn = document.getElementById('calRetryBtn');
      var emptyEl = document.getElementById('calEmpty');
      var emptyTextEl = document.getElementById('calEmptyText');
      var emptyAddBtn = document.getElementById('calEmptyAddBtn');
      var tableEl = document.getElementById('calTable');
      var tbodyEl = document.getElementById('calTbody');
      var cardsEl = document.getElementById('calCards');
      var section = document.getElementById('eventsCalendarBlock');
      if(!filtersEl || !tbodyEl || !cardsEl) return;

      var filtros = { importancias: new Set([3]), rango: 'semana' };
      var eventosCache = [];
      var cargado = false;
      var refreshTimer = null;
      var countdownTimer = null;

      // Todo se muestra en la hora REAL del aparato de quien mira (antes era siempre la de Bogotá, aunque el texto
      // decía "tu zona horaria"). El Worker, en cambio, recibe días de Bogotá (UTC-5).
      function dosCifras(n){ return String(n).padStart(2, '0'); }
      function claveDia(fecha){ var d = new Date(fecha); return d.getFullYear() + '-' + dosCifras(d.getMonth() + 1) + '-' + dosCifras(d.getDate()); }
      function claveBogota(ms){ return new Date(ms - 5 * 3600 * 1000).toISOString().slice(0, 10); }
      // "Hoy" y "Siguiente semana" (lunes a domingo) según el día local: { dia1, diaN } = primer y último día local;
      // { desde, hasta } = los días de Bogotá que hay que pedir para cubrirlos completos. "Esta semana" = null:
      // la que publica la fuente.
      function rangoElegido(){
        var h = new Date(), a, n;
        if(filtros.rango === 'hoy'){ a = new Date(h.getFullYear(), h.getMonth(), h.getDate()); n = 1; }
        else if(filtros.rango === 'siguiente'){ a = new Date(h.getFullYear(), h.getMonth(), h.getDate() + (((8 - h.getDay()) % 7) || 7)); n = 7; }
        else return null;
        var fin = new Date(a.getFullYear(), a.getMonth(), a.getDate() + n).getTime() - 1;
        return { dia1: claveDia(a), diaN: claveDia(fin), desde: claveBogota(a.getTime()), hasta: claveBogota(fin) };
      }
      function horaLocal(fechaUTC){
        var d = new Date(fechaUTC);
        return isNaN(d) ? '--:--' : dosCifras(d.getHours()) + ':' + dosCifras(d.getMinutes());
      }
      function diaLocalLargo(fechaUTC){
        try {
          var t = new Intl.DateTimeFormat('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(fechaUTC));
          return t.charAt(0).toUpperCase() + t.slice(1);
        } catch(e){ return ''; }
      }
      (function(){
        var z = document.getElementById('calZona'); if(!z) return;
        var m = -new Date().getTimezoneOffset(), a = Math.abs(m);
        z.textContent = 'en la hora de tu dispositivo (GMT' + (m < 0 ? '-' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + dosCifras(a % 60) : '') + ')';
      })();
      function impHtml(nivel){
        var out = '';
        for(var i = 1; i <= 3; i++) out += '<i class="' + (i <= nivel ? 'on' : '') + '"></i>';
        return '<span class="cal-imp" aria-hidden="true">' + out + '</span>';
      }
      function flechaDireccion(direccion){
        if(direccion === 'arriba') return ' ▲';
        if(direccion === 'abajo') return ' ▼';
        return '';
      }
      // Juan: "el lunes y el miércoles ya pasaron y sigue diciendo Pendiente... ¿por qué?" -
      // esos dos eran "Fed Chairman Warsh Speaks" y "FOMC Meeting Minutes": discursos/actas, no
      // publicaciones de un dato numérico - Forex Factory nunca les manda anterior/previsión
      // porque no existe un "Actual" que reportar, así que iban a decir "Pendiente..." para
      // siempre (no es que el dato se esté demorando, es que ese evento no tiene dato). Un
      // evento SÍ es de este tipo cuando no trae NI anterior NI previsión - los indicadores
      // reales (CPI, Retail Sales, etc.) siempre traen al menos el valor anterior.
      function esEventoSinDato(ev){
        return ev.anterior == null && ev.prevision == null;
      }
      function celdaActualHtml(ev, ahoraMs){
        if(ev.actual == null && esEventoSinDato(ev)) return '—';
        var pasoLaHora = Date.parse(ev.fechaUTC) <= ahoraMs;
        if(ev.actual == null){
          // 12 horas después ya no es que "se esté demorando": no hay de dónde leerlo
          if(pasoLaHora && ahoraMs - Date.parse(ev.fechaUTC) < 12 * 3600 * 1000) return '<span class="cal-pendiente">Pendiente…</span>';
          return pasoLaHora ? '<span title="No encontramos el dato publicado">—</span>' : '—';
        }
        var clase = ev.tendencia === 'bueno' ? ' cal-bueno' : ev.tendencia === 'malo' ? ' cal-malo' : '';
        return '<span class="cal-cell-actual' + clase + '">' + escapeHtml(ev.actual) + flechaDireccion(ev.direccion) + '</span>';
      }

      function filtraEventos(){
        return eventosCache.filter(function(ev){
          return filtros.importancias.has(ev.importancia);
        });
      }

      function encuentraProximoId(eventosOrdenados, ahoraMs){
        for(var i = 0; i < eventosOrdenados.length; i++){
          if(Date.parse(eventosOrdenados[i].fechaUTC) > ahoraMs) return eventosOrdenados[i].id;
        }
        return null;
      }

      function textoCuentaRegresiva(fechaUTC, ahoraMs){
        var ms = Date.parse(fechaUTC) - ahoraMs;
        if(ms <= 0) return 'en curso';
        var min = Math.round(ms / 60000);
        if(min < 1) return 'en menos de 1 min';
        if(min < 60) return 'en ' + min + ' min';
        var h = Math.floor(min / 60), restoMin = min % 60;
        if(h >= 48) return 'en ' + Math.floor(h / 24) + ' días';
        return 'en ' + h + 'h' + (restoMin ? ' ' + restoMin + 'min' : '');
      }

      function render(){
        var filtrados = filtraEventos().slice().sort(function(a, b){ return Date.parse(a.fechaUTC) - Date.parse(b.fechaUTC); });
        skelEl.style.display = 'none';
        errorEl.style.display = 'none';
        if(!filtrados.length){
          // Juan: "hoy no se ve nada" - resultó ser que SÍ hay eventos ese día, solo que
          // ninguno es de impacto "Alta" (el filtro por defecto) - el mensaje genérico de
          // "no hay eventos" no distinguía eso de que de verdad no haya datos (ej. Forex
          // Factory todavía no publicó la semana que viene), así que se sentía como que algo
          // estaba roto. Ahora el mensaje y el botón cambian según cuál de los dos casos es.
          if(eventosCache.length > 0){
            var nivel = ['', 'baja', 'media', 'alta'], activos = Array.from(filtros.importancias).sort().reverse().map(function(i){ return nivel[i]; });
            emptyTextEl.textContent = 'Hay ' + eventosCache.length + ' evento' + (eventosCache.length === 1 ? '' : 's') + ' en este rango, pero ninguno de importancia ' + activos.join(' o ') + ' (tu filtro actual).';
            emptyAddBtn.style.display = '';
          } else {
            emptyTextEl.textContent = 'Todavía no hay eventos publicados para este rango de fechas — vuelve a intentar más tarde.';
            emptyAddBtn.style.display = 'none';
          }
          emptyEl.style.display = 'block';
          tableEl.style.display = 'none';
          cardsEl.style.display = 'none';
          return;
        }
        emptyEl.style.display = 'none';
        tableEl.style.display = '';
        cardsEl.style.display = '';

        var ahoraMs = Date.now();
        var proximoId = encuentraProximoId(filtrados, ahoraMs);

        var filasHtml = '', cardsHtml = '', diaActual = null;
        filtrados.forEach(function(ev){
          var clave = claveDia(ev.fechaUTC);
          if(clave !== diaActual){
            diaActual = clave;
            var tituloDia = escapeHtml(diaLocalLargo(ev.fechaUTC));
            filasHtml += '<tr class="cal-day-row"><td colspan="7">' + tituloDia + '</td></tr>';
            cardsHtml += '<div class="cal-card-day">' + tituloDia + '</div>';
          }
          var esProximo = ev.id === proximoId;
          var countdown = esProximo ? '<span class="cal-cell-countdown">' + textoCuentaRegresiva(ev.fechaUTC, ahoraMs) + '</span>' : '';
          var actualHtml = celdaActualHtml(ev, ahoraMs);
          var previsionTxt = ev.prevision != null ? escapeHtml(ev.prevision) : '—';
          var anteriorTxt = ev.anterior != null ? escapeHtml(ev.anterior) : '—';
          filasHtml += '<tr class="cal-row' + (esProximo ? ' cal-row-next' : '') + '" data-cal-id="' + ev.id + '">' +
            '<td class="cal-cell-hora">' + horaLocal(ev.fechaUTC) + countdown + '</td>' +
            '<td class="cal-cell-divisa">' + escapeHtml(ev.divisa) + '</td>' +
            '<td>' + impHtml(ev.importancia) + '</td>' +
            '<td class="cal-cell-evento">' + escapeHtml(ev.eventoES || ev.evento) + '</td>' +
            '<td class="cal-cell-actual">' + actualHtml + '</td>' +
            '<td class="cal-cell-prevision">' + previsionTxt + '</td>' +
            '<td class="cal-cell-anterior">' + anteriorTxt + '</td>' +
          '</tr>';
          cardsHtml += '<div class="cal-card' + (esProximo ? ' cal-row-next' : '') + '" data-cal-id="' + ev.id + '">' +
            '<div class="cal-card-top">' + impHtml(ev.importancia) + '<span class="cal-cell-hora">' + horaLocal(ev.fechaUTC) + '</span>' +
              '<span class="cal-cell-divisa">' + escapeHtml(ev.divisa) + '</span>' + countdown +
            '</div>' +
            '<div class="cal-card-title">' + escapeHtml(ev.eventoES || ev.evento) + '</div>' +
            '<div class="cal-card-vals">' +
              '<span><b>Actual</b>' + actualHtml + '</span>' +
              '<span><b>Previsión</b>' + previsionTxt + '</span>' +
              '<span><b>Anterior</b>' + anteriorTxt + '</span>' +
            '</div>' +
          '</div>';
        });
        tbodyEl.innerHTML = filasHtml;
        cardsEl.innerHTML = cardsHtml;
      }

      function tickCountdown(){
        if(!cargado) return;
        var spans = document.querySelectorAll('#calTbody .cal-cell-countdown, #calCards .cal-cell-countdown');
        if(!spans.length) return;
        var filtrados = filtraEventos().slice().sort(function(a, b){ return Date.parse(a.fechaUTC) - Date.parse(b.fechaUTC); });
        var ahoraMs = Date.now();
        var proximoId = encuentraProximoId(filtrados, ahoraMs);
        var proximo = filtrados.find(function(e){ return e.id === proximoId; });
        if(!proximo) return;
        var texto = textoCuentaRegresiva(proximo.fechaUTC, ahoraMs);
        spans.forEach(function(s){ s.textContent = texto; });
      }

      function construyeUrl(){
        var params = new URLSearchParams();
        var rango = rangoElegido();
        if(rango){ params.set('desde', rango.desde); params.set('hasta', rango.hasta); }
        params.set('paises', 'US'); // solo Estados Unidos (22-dic-2026, pedido de Juan)
        var qs = params.toString();
        return EVENTS_CAL_URL + (qs ? '?' + qs : '');
      }

      // si no contesta en 20 s se da por fallido (antes se quedaba cargando para siempre)
      function pide(url){
        var ctl = typeof AbortController === 'function' ? new AbortController() : null;
        var reloj = setTimeout(function(){ if(ctl) ctl.abort(); }, 20000);
        return fetch(url, ctl ? { signal: ctl.signal } : undefined)
          .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .finally(function(){ clearTimeout(reloj); });
      }
      var pedido = 0;
      function cargar(){
        var este = ++pedido, rango = rangoElegido(); // una respuesta vieja (otro filtro) no pisa a la nueva
        if(!cargado){
          skelEl.style.display = '';
          errorEl.style.display = 'none';
          emptyEl.style.display = 'none';
          tableEl.style.display = 'none';
          cardsEl.style.display = 'none';
        }
        bannerEl.style.display = 'none';
        pide(construyeUrl())
          .then(function(data){
            if(este !== pedido) return;
            eventosCache = (Array.isArray(data.eventos) ? data.eventos : []).filter(function(ev){
              if(ev.divisa !== 'USD') return false;
              var dia = claveDia(ev.fechaUTC);
              return !rango || (dia >= rango.dia1 && dia <= rango.diaN);
            });
            cargado = true;
            if(data.desactualizado){
              bannerEl.textContent = '⚠️ Mostrando la última copia guardada - no se pudo conectar a la fuente en vivo justo ahora.';
              bannerEl.style.display = '';
            } else if(data.preliminar && eventosCache.length){
              bannerEl.textContent = '📅 Agenda oficial de los datos más importantes. La lista completa y la previsión aparecen el domingo.';
              bannerEl.style.display = '';
            }
            render();
          })
          .catch(function(){
            if(este !== pedido) return;
            if(!cargado){
              skelEl.style.display = 'none';
              errorEl.style.display = 'flex';
              tableEl.style.display = 'none';
              cardsEl.style.display = 'none';
              emptyEl.style.display = 'none';
            } else {
              bannerEl.textContent = '⚠️ No se pudo actualizar el calendario justo ahora - mostrando los últimos datos cargados.';
              bannerEl.style.display = '';
            }
          });
      }

      filtersEl.addEventListener('click', function(e){
        var btn = e.target.closest('.cal-filter-btn');
        if(!btn) return;
        if(btn.dataset.calRange){
          if(btn.classList.contains('active')) return;
          filtersEl.querySelectorAll('[data-cal-range]').forEach(function(b){ b.classList.remove('active'); });
          btn.classList.add('active');
          filtros.rango = btn.dataset.calRange;
          cargado = false;
          cargar();
          return;
        }
        var set = filtros.importancias;
        var valorTyped = Number(btn.dataset.calValue);
        var estaActivo = btn.classList.contains('active');
        if(estaActivo && set.size <= 1) return; // siempre debe quedar al menos 1 activo
        if(estaActivo){ set.delete(valorTyped); btn.classList.remove('active'); }
        else { set.add(valorTyped); btn.classList.add('active'); }
        render();
      });

      if(retryBtn) retryBtn.addEventListener('click', function(){ cargado = false; cargar(); });
      if(emptyAddBtn) emptyAddBtn.addEventListener('click', function(){
        filtros.importancias.add(1).add(2);
        filtersEl.querySelectorAll('[data-cal-filter="importancia"]').forEach(function(b){ b.classList.add('active'); });
        render();
      });

      // Mi Arrecife (dashboard) mueve .events-card a otra parte del DOM, pero el
      // IntersectionObserver de abajo sigue vigilando ESTA sección en su ubicación original -
      // que ahí nunca "entre en pantalla" (está dentro de otra categoría, oculta) no debe dejar
      // el calendario cargando para siempre dentro del widget. ensureEventsCalendarLoaded() es
      // la manera de forzar la carga sin depender de ese observer - cargado ya evita pedir dos
      // veces si el observer normal también llega a disparar.
      window.ensureEventsCalendarLoaded = cargar;
      // cada minuto, pero solo si el calendario se está viendo; al volver a la pestaña, de una vez
      var ultimoPedido = 0;
      function refresca(){
        if(document.hidden || !calVisible()) return;
        ultimoPedido = Date.now();
        cargar();
      }
      function calVisible(){ return filtersEl.offsetParent !== null; }
      document.addEventListener('visibilitychange', function(){ if(!document.hidden && cargado && Date.now() - ultimoPedido > 60000) refresca(); });

      // igual que antes con el iframe: no se pide nada hasta que la sección esté por entrar en
      // pantalla de verdad (rootMargin 200px), para no gastar la llamada al Worker en una visita
      // que ni siquiera llega a desplazarse hasta acá
      if(section && typeof IntersectionObserver !== 'undefined'){
        var obs = new IntersectionObserver(function(entries){
          entries.forEach(function(entry){
            if(entry.isIntersecting){
              cargar();
              refreshTimer = setInterval(refresca, 60000);
              countdownTimer = setInterval(tickCountdown, 1000);
              obs.disconnect();
            }
          });
        }, { rootMargin: '200px' });
        obs.observe(section);
      } else {
        cargar();
        refreshTimer = setInterval(refresca, 60000);
        countdownTimer = setInterval(tickCountdown, 1000);
      }
    })();
