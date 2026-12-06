export const CATEGORIES = [
  ['A','面对面与仰卧'],['B','上位与跨坐'],['C','坐姿与椅边'],['D','侧卧与省力'],
  ['E','背向与跪姿'],['F','站立与支撑'],['G','交叉轴与头脚反向'],['H','托举与高难度']
];
export const BODY_MODS = [
  ['TAIL-01','长尾'],['MULTIARM-01','多臂'],['DUAL-01','双体 / 多接口'],['SIZE-01','明显体型差'],
  ['HEIGHT-01','身高差'],['FLEX-01','额外柔韧'],['TEMP-01','特殊体温'],['FORM-01','非固定人形']
];
export const ACTIVITIES = [
  ['ACT-CLOSE','贴抱 / 亲吻'],['ACT-RUB','外部摩擦'],['ACT-MANUAL-ONE','单向手部'],['ACT-MANUAL-MUTUAL','双方手部'],
  ['ACT-ORAL-ONE','单向口部'],['ACT-ORAL-MUTUAL','双方口部'],['ACT-INTERNAL-ONE','单路内部接触'],['ACT-INTERNAL-MULTI','多路 / 双体'],
  ['ACT-TOY-EXTERNAL','外部玩具'],['ACT-TOY-INTERNAL','内部玩具'],['ACT-CONTROL','肢体控制'],['ACT-VOICE-SYNC','现实同步引导']
];
export const ENVIRONMENTS = [
  ['ENV-BED','床'],['ENV-MAT','地垫'],['ENV-WALL','墙面'],['ENV-CHAIR','椅子'],['ENV-SOFA','沙发'],['ENV-BED-EDGE','床沿'],
  ['ENV-TABLE','桌 / 台面'],['ENV-CUSHION','枕垫'],['ENV-WET','浴室 / 湿滑'],['ENV-MIRROR','镜面'],['ENV-NARROW','狭窄空间'],['ENV-STEP','台阶']
];

const BASE_NAMES = {
 A:['面对面仰卧','夹腿贴抱','半躺抱坐','胸贴胸俯靠','双腿抬高仰卧','单腿高低差仰卧','床沿仰卧','垫高骨盆仰卧'],
 B:['正向跨坐','反向跨坐','深蹲跨坐','半跪跨坐','前倾伏身跨坐','后仰支撑跨坐','侧向跨坐','单膝偏置跨坐'],
 C:['面对面对坐','椅边面对面','前后叠坐','床沿侧坐','直立腿上跨坐','反向腿上坐','并排侧坐转身','V 字对坐'],
 D:['前后侧卧贴抱','面对面侧卧','半侧半仰','交叉侧卧','单腿搭跨侧卧','屈膝嵌套侧卧','剪式互锁侧卧','错层侧卧叠合'],
 E:['背向跪撑','背向跪坐','俯卧贴靠','胸腹支撑跪姿','面对面直立跪','同向直立跪','单膝偏置背向','家具前倾跪姿'],
 F:['面对面站立','背向站立贴靠','单腿抬高支撑','墙面支撑','面对面单腿环抱站姿','家具前倾站姿','侧向墙角支撑','错步互锁站姿'],
 G:['头脚反向叠合','头脚反向侧卧','头脚反向坐卧组合','T 字垂直交叉','X 字斜交','垂直侧卧叠合','反向平行俯仰','横坐腿上'],
 H:['面对面环抱托举','墙辅助托举','背向承托抱持','床沿半托举','跪姿环抱抬升','肩背支撑抬臀','桥式弓身支撑','肩背支持半倒置']
};
const CAT_META = {
 A:{face:3,rear:0,ai:4,risk:0,tags:['面对面','仰卧']},
 B:{face:2,rear:1,ai:4,risk:1,tags:['跨坐','主导权流动']},
 C:{face:2,rear:1,ai:5,risk:0,tags:['坐姿','稳定']},
 D:{face:2,rear:2,ai:4,risk:0,tags:['侧卧','省力']},
 E:{face:0,rear:3,ai:5,risk:1,tags:['背向','跪姿']},
 F:{face:2,rear:2,ai:4,risk:1,tags:['站姿','支撑']},
 G:{face:0,rear:1,ai:3,risk:1,tags:['交叉轴','反向']},
 H:{face:2,rear:1,ai:3,risk:2,tags:['托举','高难度']}
};
const BASE_OVERRIDES = {
 'A03':{ai:5,risk:0,tags:['面对面','半躺','拥抱']},'A07':{risk:1,env:['ENV-BED-EDGE']},'A08':{risk:1,env:['ENV-CUSHION']},
 'B02':{face:0,rear:3},'B03':{risk:2},'B04':{risk:0},'B07':{tags:['侧轴','跨坐']},'B08':{risk:1},
 'C02':{env:['ENV-CHAIR']},'C04':{env:['ENV-BED-EDGE']},'C06':{face:0,rear:3},'C07':{face:2,rear:1},
 'D01':{face:0,rear:3},'D02':{face:3,rear:0},'D04':{risk:1},'D07':{risk:1},
 'E03':{rear:3},'E04':{env:['ENV-CUSHION']},'E05':{face:3,rear:0},'E06':{face:0,rear:3},'E08':{env:['ENV-SOFA','ENV-BED-EDGE']},
 'F02':{face:0,rear:3},'F03':{risk:1},'F04':{env:['ENV-WALL']},'F06':{env:['ENV-TABLE','ENV-SOFA']},'F07':{env:['ENV-WALL']},
 'G01':{activities:['ACT-ORAL-MUTUAL']},'G02':{activities:['ACT-ORAL-MUTUAL']},'G03':{risk:1},'G05':{risk:1},
 'H01':{risk:2,mods:['SIZE-01']},'H02':{risk:2,env:['ENV-WALL']},'H03':{risk:2},'H04':{risk:1,env:['ENV-BED-EDGE']},'H05':{risk:1},'H06':{risk:2,mods:['FLEX-01']},'H07':{risk:3,mods:['FLEX-01']},'H08':{risk:3,mods:['FLEX-01']}
};
const NEXT = {
 A:['B01','A03','D02'],B:['A03','C01','B04'],C:['A03','D01','F01'],D:['A01','C03','E03'],
 E:['E02','D01','F02'],F:['C04','F01','E02'],G:['D04','G04','C08'],H:['F01','H04','C05']
};
export const CARDS = [];
for (const [cat,names] of Object.entries(BASE_NAMES)) {
  names.forEach((name,i)=>{
    const id=cat+String(i+1).padStart(2,'0');
    const meta={...CAT_META[cat],...(BASE_OVERRIDES[id]||{})};
    CARDS.push({
      id:'HAI-'+id, short:id, name, category:cat, specialized:false,
      face:meta.face, rear:meta.rear, ai:meta.ai, risk:meta.risk,
      tags:[...CAT_META[cat].tags,...(meta.tags||[])],
      mods:meta.mods||[], env:meta.env||[], activities:meta.activities||[],
      next:NEXT[cat]||[]
    });
  });
}

const SPECIAL = [
 ['S01','莲花锁坐','classic',0,['FLEX-01'],[],['ACT-CLOSE'],'闭环腿位'],
 ['S02','侧跪扭结','classic',1,['FLEX-01'],[],[],'侧卧 + 跪姿混合'],
 ['S03','反桌面面对面','classic',2,['FLEX-01'],['ENV-MAT'],[],'四点反向自承重'],
 ['S04','斜桥跨层','classic',2,['FLEX-01'],['ENV-MAT'],[],'双层斜面'],
 ['S05','双层剪式互锁','classic',1,['FLEX-01'],[],[],'多点腿部互锁'],
 ['S06','半俯十字','classic',1,[],['ENV-BED'],['ACT-ORAL-ONE'],'半俯 + 90°横轴'],
 ['S07','侧抱横坐','classic',0,['SIZE-01'],[],['ACT-CLOSE'],'骨盆横向、躯干回转'],
 ['S08','跪侧交错抱合','classic',1,['SIZE-01','HEIGHT-01'],[],['ACT-CLOSE'],'一跪一半卧'],
 ['S09','双台阶错层站','architecture',1,['HEIGHT-01'],['ENV-STEP'],[],'双脚底不同平面'],
 ['S10','椅背隔断跨撑','architecture',1,[],['ENV-CHAIR'],[],'家具成为硬隔断'],
 ['S11','沙发扶手侧伏','architecture',1,['FLEX-01'],['ENV-SOFA'],[],'扶手高位承重'],
 ['S12','长椅横跨','architecture',1,['SIZE-01'],[],[],'窄面限制躯干'],
 ['S13','床角斜坐','architecture',0,['HEIGHT-01'],['ENV-BED-EDGE'],[],'双边缘角点'],
 ['S14','低台单膝高差','architecture',1,['HEIGHT-01','SIZE-01'],['ENV-STEP'],[],'膝/脚底不同平面'],
 ['S15','门框双侧支撑','architecture',2,['HEIGHT-01'],['ENV-NARROW'],['ACT-CONTROL'],'双手各占硬边界'],
 ['S16','扶手椅横抱','architecture',0,['SIZE-01'],['ENV-CHAIR'],['ACT-CLOSE'],'人体 + 双扶手多点支撑'],
 ['S17','推车式承腿','acro',2,['FLEX-01','SIZE-01'],['ENV-MAT'],[],'前端支撑、后端托举'],
 ['S18','反向推车式','acro',3,['FLEX-01'],['ENV-MAT'],[],'反向两端支撑'],
 ['S19','单臂侧板贴合','acro',2,['FLEX-01'],['ENV-MAT'],[],'偏侧极少支点'],
 ['S20','墙辅助手倒立','acro',3,['FLEX-01'],['ENV-WALL'],[],'手掌 + 墙面倒置'],
 ['S21','跪姿后弯承托','acro',2,['FLEX-01','SIZE-01'],['ENV-MAT'],[],'后弯依赖伴侣支撑'],
 ['S22','站姿后弯墙托','acro',3,['FLEX-01'],['ENV-WALL'],[],'双脚 + 背后支撑'],
 ['S23','双端横抱悬梁','acro',3,['SIZE-01','MULTIARM-01'],[],[],'横轴双端人体托举'],
 ['S24','镜像双桥','acro',3,['FLEX-01','FORM-01'],['ENV-MAT'],[],'双方同时高张力自承重'],
 ['S25','尾巴三脚架抱合','nonhuman',0,['TAIL-01'],[],['ACT-CLOSE'],'第三承重肢体'],
 ['S26','尾环半悬抱','nonhuman',0,['TAIL-01','SIZE-01'],['ENV-BED-EDGE'],[],'可卷握承重尾'],
 ['S27','四臂摇篮','nonhuman',0,['MULTIARM-01','SIZE-01'],[],['ACT-CLOSE'],'四臂分区承重'],
 ['S28','四臂支撑锁架','nonhuman',0,['MULTIARM-01'],[],['ACT-CONTROL'],'支撑臂与互动臂分离'],
 ['S29','双体偏轴跨坐','nonhuman',0,['DUAL-01','FLEX-01'],[],['ACT-INTERNAL-MULTI'],'双接口偏置轴'],
 ['S30','双轴错层贴合','nonhuman',0,['DUAL-01','SIZE-01'],[],['ACT-INTERNAL-MULTI'],'两条独立接触轴'],
 ['S31','柔体环绕摇篮','nonhuman',0,['FORM-01','TAIL-01','TEMP-01'],[],['ACT-CLOSE'],'躯干成为环形支撑'],
 ['S32','径向附肢平台','nonhuman',0,['FORM-01','MULTIARM-01','SIZE-01'],[],['ACT-CONTROL'],'径向多支点']
];
for (const [short,name,group,risk,mods,env,activities,reason] of SPECIAL) {
  CARDS.push({
    id:'HAI-'+short, short, name, category:'S', specialized:true, group, risk, mods, env, activities, reason,
    ai: group==='nonhuman'?5:3, face: group==='classic'?2:1, rear:1,
    tags: group==='nonhuman'?['非人专属',reason]:group==='architecture'?['家具拓扑',reason]:group==='acro'?['高难度',reason]:['稀有经典',reason],
    next:[]
  });
}
export const LABELS = Object.fromEntries([...BODY_MODS,...ACTIVITIES,...ENVIRONMENTS]);