# writes ep1/cues.json: every sound of the episode, by time. run: python ep1/cues.py
import json, os
fx, nt = [], []
def a(f, at, g=.5, *args, **k): fx.append(dict(fx=f, at=round(at, 3), g=g, args=list(args), **k))
def n(at, f, d, kind, g=1, p=0): nt.append([round(at, 3), f, d, kind, g, p])
N = lambda s: 440 * 2 ** ((dict(C=-9, D=-7, E=-5, F=-4, G=-2, A=0, B=2)[s[0]] + (1 if '#' in s else -1 if 'b' in s else 0) + 12 * (int(s[-1]) - 4)) / 12)
def arp(t, notes, dt, kind='harp', g=1, d=1.2):
    for i, x in enumerate(notes.split()): n(t + i * dt, N(x), d, kind, g, .3 * (-1) ** i)
def chord(t, notes, d, kind='strings', g=1):
    for i, x in enumerate(notes.split()): n(t, N(x), d, kind, g / len(notes.split()) * 1.6, .35 * (i - 1))
# 1: the rock
a('stonecrack', 0, .75); a('rumble', 0, .6, 2.2); a('rocks', .15, .45, 1.8, 26); a('riser', .7, .35, 1.45); a('whoosh', 1.55, .5, .65); a('crash', 2.2, 1.0, space='hall', wet=.3)
for i in range(5): a('drum', .1 + i * .42, .3 + .06 * i)
# the hat and the crown
a('hatroll', 2.95, .4, 1.8); a('heart', 5.0, .35); a('whoosh', 5.57, .3, .45); a('crownhit', 6.0, .6, space='hall', wet=.7); chord(6.0, 'C4 E4 G4 C5', 1.3, 'horn', .9)
# 2: the bedroom
a('birds', 8.2, .10, 7.5); arp(7.35, 'G4 B4 D5 G5 B5 D6', .07, g=.8); a('gasp', 7.35, .22, 1, .35); a('cloth', 7.95, .25, .4, pan=-.5); a('cloth', 8.12, .25, .4, pan=.5); a('whoosh', 8.3, .3, .7); a('cloth', 9.75, .3, .5)
chord(8.4, 'G3 D4 B4', 2.6, g=.9); chord(10.9, 'C3 G3 E4', 2.0, g=.9); chord(12.8, 'D3 A3 F#4', 1.7, g=.9)
arp(10.4, 'G4 D5 B4 D5 C5 E5 G4 E5 F#4 A4 D5 A4', .3, g=.55); a('sting', 14.62, .12); n(14.62, N('D5'), .5, 'pizz', .9); n(14.75, N('A5'), .5, 'pizz', .9)
# 3: the throne room
a('doors', 16.35, .5, space='hall'); 
for t, c, d in [(16.5, 'D3 A3 D4 F#4', .32), (16.85, 'D3 A3 D4 F#4', .18), (17.05, 'G3 B3 D4 G4', .4), (17.5, 'A3 C#4 E4 A4', 1.2)]: chord(t, c, d, 'horn', .85)
for i in range(9): a('step', 16.6 + i * .5, .2, space='hall', wet=.4)
chord(18.78, 'D4 F#4 A4', .8, 'horn', .55); a('tick', 19.95, .15, 3200); chord(19.95, 'Bb3 D4 F4', .7, 'horn', .5); n(21.25, N('D4'), .4, 'pizz', .8); n(21.45, N('C#4'), .4, 'pizz', .8); n(21.65, N('C4'), .5, 'pizz', .8)
chord(22.0, 'D2 A2 D3', 3.4, g=1.1); chord(25.4, 'Bb1 F2 D3', 3.2, g=1.1); a('laugh', 26.2, .16, 2, space='hall', wet=.5); a('laugh', 30.82, .55, 2, space='hall', wet=.45); a('laugh', 31.02, .4, 2, space='hall', wet=.45, pan=-.4)
# 4: the secret advantage
chord(31.8, 'A2 E3 C4', 1.6, g=.8); arp(33.35, 'E4 A4 B4 E5 F#5', .2, g=.75); a('rocks', 34.3, .10, .6, 6)
for i in range(4): a('whoosh', 35.32 + i * .8375, .25, .25)
a('paper', 35.45, .4, .5); a('tape', 36.3, .4, .5); a('tick', 37.15, .35, 900); a('tick', 37.42, .35, 900); a('hammer', 38.0, .35); a('hammer', 38.35, .35)
arp(35.4, 'A4 E5 C#5 E5 F#4 D5 A4 D5 G4 D5 B4 D5 A4 E5 C#5 A5', .209, 'harp', .7); chord(35.4, 'A3 E4', 1.6, g=.7); chord(37.0, 'G3 D4 B4', 1.6, g=.8)
chord(38.8, 'A2 E3', 2.6, g=.8); 
for i, x in enumerate(['A4', 'C5', 'E5']): n(40.12 + i * .3, N(x), .4, 'pizz', .9); a('ui', 40.14 + i * .3, .22, 1500 + 350 * i)
# 5: the chandelier
a('stonecrack', 41.9, 1.0, space='hall', wet=.6); a('rumble', 41.95, .5, 4.4); a('rocks', 42.0, .35, 2.6, 24, space='hall'); a('gasp', 42.45, .5, 7, .5, space='hall', wet=.4); a('stonecrack', 42.9, .7, space='hall'); a('slide', 42.95, .25, .6, 70); a('scream', 43.05, .32, 6, .8, space='hall', wet=.5)
for i in range(9): a('drum', 42.9 + i * .23, .28 + .03 * i)
for i in range(7): a('step', 44.25 + i * .16, .4, space='hall', wet=.2)
a('cloth', 45.2, .5, .3); a('rev', 45.5, .5, 1.0); a('whoosh', 45.35, .45, 1.1); a('crash', 46.5, 1.0, space='hall', wet=.7); a('rocks', 47.1, .5, 2.2, 34, space='hall', wet=.5); a('rumble', 46.5, .5, 1.8); a('steam', 46.9, .12, 1.8)
n(48.9, N('D5'), 1.2, 'harp', .5); chord(49.4, 'D3 A3', 1.9, g=.35)
# 6: the beginning
chord(51.6, 'D3 A3 F#4', 1.9, g=.8); chord(53.4, 'G3 D4 B4', 1.9, g=.95); arp(51.7, 'D4 A4 D5 F#5 G4 B4 D5 G5 B5', .4, g=.6); a('cloth', 54.65, .35, .5); a('step', 54.95, .35, space='hall'); a('step', 55.35, .35, space='hall')
chord(55.3, 'E3 B3 G4', 2.0, g=.95); chord(57.2, 'A2 E3 C#4 A4', 2.3, g=1.0); chord(59.5, 'D3 A3 D4 F#4', 2.9, g=1.1); arp(59.6, 'D5 F#5 A5 D6', .11, g=.7)
chord(61.9, 'D3 A3 D4 F#4 A4', .5, 'horn', 1.1); a('impact', 62.45, .9, 44, 1.4, space='hall'); a('hammer', 62.85, .4); a('hammer', 63.1, .4); arp(63.4, 'D4 A4 D5 F#5 A5', .16, g=.7)
beds = [dict(bed='site', **{'from': 0, 'to': 2.2}, out=.02), dict(bed='dawn', **{'from': 7.2, 'to': 16.4}), dict(bed='castle', **{'from': 16.4, 'to': 35.3}), dict(bed='site', **{'from': 35.35, 'to': 38.7}, out=.05), dict(bed='castle', **{'from': 38.7, 'to': 62.4})]
json.dump(dict(duration=65, fx=fx, notes=nt, beds=beds, music=[], mute=[[41.75, 42.0]], muffle=[[45.5, 46.48, 900]], level={'p2': .85, 'p0': 1.12, 'p3': 1.12}), open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cues.json'), 'w'), indent=0)
