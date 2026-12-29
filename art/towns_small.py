# a small picture of every building, for the stats page
import sys; HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__)); sys.path.insert(0, HERE)
from more21 import *
KINDS = 'hut barn house church flats office bank petrol depot power tower works freezer mill dam airport lab spire zoo palace cannon wtower altar lamp bell den robot rocketb'.split(); W_ = {}
for k in KINDS:
    if k in A: W_['bld_' + k] = A[k]
    else: print('no model called', k)
if __name__ == '__main__': main(W_, NEW, 'names23.txt'); open(HERE + '/names23.txt', 'w').write(','.join(f'b_{k}:bld_{k}' for k in KINDS if k in A) + ',b_ruin:bld_hut')
