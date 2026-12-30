#!/bin/sh
# Rebuilds every 3D model and picture from the scripts in this folder. Needs: pip install bpy numpy opencv-python-headless
set -e
cd "$(dirname "$0")"; mkdir -p npz out
python3 export.py                                    # models in the city -> ../src/models.js
for f in pics more more2 more3 more4 more5 more6 more7 more8 more9 more10 more11 more12 more13 more14 more15 more16 more17 more18 more19 more20 more21 more22 more23 more24 more25 more26 more27 more28 more29 more30 more32 more33 more34 more35 towns_small towns towns2 towns3 towns4 towns5 towns6 towns7 isles space_pics more31; do python3 $f.py > /dev/null; done
ls npz | sed 's/\.npz$//' > out/all.txt
cards=$( (cat names.txt names2.txt names3.txt names4.txt names5.txt names6.txt names7.txt names8.txt names9.txt names10.txt names11.txt names12.txt names13.txt names14.txt names15.txt names16.txt names17.txt names18.txt names19.txt names20.txt names21.txt | tr ',\n' '\n\n'; cat names22.txt <(echo ,) names23.txt <(echo ,) names24.txt <(echo ,) names25.txt <(echo ,) names26.txt <(echo ,) names27.txt <(echo ,) names28.txt <(echo ,) names29.txt <(echo ,) names30.txt <(echo ,) names31.txt <(echo ,) names32.txt <(echo ,) names33.txt <(echo ,) names34.txt | tr ',' '\n' | sed 's/.*://') | sort -u | grep -v '^g_' | grep . | paste -sd, -)
gods=$(cat names2.txt names3.txt names4.txt names5.txt names6.txt names7.txt names8.txt names9.txt names13.txt names15.txt names17.txt names18.txt names19.txt names20.txt names21.txt names29.txt | tr ',\n' '\n\n' | grep '^g_' | paste -sd, -)
python3 export_isl.py                               # what the newest gods put on the island
python3 export_gods.py                               # and the gods themselves, for their huge moves
towns=$(grep '^t_' out/all.txt | paste -sd, -)
python3 picshot.py "$cards" out/pics 224 20
python3 picshot.py "$gods,$(ls npz | grep '^g_p_' | sed 's/.npz//' | paste -sd, -)" out/gods 480 24
python3 townshot.py "$towns" out/towns 440 24
python3 isleshot.py "$(cat isles.txt),$(tail -1 spaces.txt)" out/isles 260 32
python3 atlas.py
echo "Done. Run npm run build next."
