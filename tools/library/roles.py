"""Speaker turns are editorial decisions, independent of caption boundaries."""
# Positions at which a new caption continues the previous speaker (1-based).
CONTINUE={0:{5},1:{7},2:{3,7},3:{4},4:{7},7:{5},8:{3},9:{4},
          14:{4},18:{9},23:{5},24:{5}}
PARTNER={'us':'p311','p225':'p226','p374':'p326','p248':'p251'}
STARTERS={
 4:'111212112221',
 6:'121121211211',
 7:'122121221212',
 9:'121221212121',
 10:'121211221221'
}
def cast(lesson,count):
 role=1
 for line in range(1,count+1):
  if line>1 and line not in CONTINUE.get(lesson,()):role=3-role
  yield role
