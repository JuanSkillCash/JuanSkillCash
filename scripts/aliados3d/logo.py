#!/usr/bin/env python3
"""Logo de ZOOMEX en vector (assets/img/aliados/zoomex.svg), medido sobre la imagen que mando Juan (24-dic-2026). Uso: python3 scripts/aliados3d/logo.py"""
import math, os
C1, C2, Y, R, W = 314, 498, 158.5, 79, 63  # centros de los dos anillos, altura, radio del centro del trazo y grosor
b, re, ri = math.asin(R / ((C2 - C1) / 2)), R + W / 2, R - W / 2
p = lambda c, r, g: '%.1f %.1f' % (c + r * math.cos(g), Y - r * math.sin(g))
g = math.radians
inf = (f'M{p(C1, re, g(-53))}A{re} {re} 0 1 1 {p(C1, re, math.pi / 2 - b)}L{p(C2, ri, 1.5 * math.pi - b)}A{ri} {ri} 0 1 0 {p(C2, ri, g(142.5))}'
       f'L{p(C2, re, g(127))}A{re} {re} 0 1 1 {p(C2, re, 1.5 * math.pi - b)}L{p(C1, ri, math.pi / 2 - b)}A{ri} {ri} 0 1 0 {p(C1, ri, g(-37.5))}Z')
letras = ('M50 53H207V101L115 216H207V264H50V214L140 101H50ZM617 53H668L727 146 786 53H836V264H783V137L739 217H714L670 137V264H617ZM858 53H1005V101H911V135H992V182H911V216H1005V264H858Z'
          'M1017 53H1079L1162 158 1079 264H1017L1098 158ZM1168 53H1230L1166 140 1133 98ZM1166 177 1230 264H1168L1133 219Z')
out = os.path.join(os.path.dirname(__file__), '../../assets/img/aliados/zoomex.svg')
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 45 1180 227" width="1180" height="227" fill="#12f7e8"><path d="{letras}{inf}"/></svg>\n')
