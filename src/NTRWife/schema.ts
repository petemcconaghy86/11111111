export const Schema = z.object({
  系统变量: z.object({
    当前时间: z.string().prefault('2024/3/10 19:00'),
    当前情景: z.string().prefault('江南市/锦绣御园/802室/安碧如与<user>在家/周日晚上'),
    时间段: z.enum(['早晨', '上午', '午间', '下午', '黄昏', '夜间', '深夜']).prefault('夜间'),
    主线最近经历: z.string().prefault('安碧如刚在瑜伽馆连上三节流瑜伽回家洗澡，等老公回来揉腿'),
  }).prefault({}),

  安碧如: z.object({
    堕落值: z.coerce.number().transform(v => _.clamp(v, 0, 100)).prefault(0),
    心理状态: z.string().prefault('老公回来了正好让他给我揉腿，茶几新买的丝袜还没试穿'),
    丝袜状态: z.object({
      款色: z.string().prefault('未穿'),
      完整性: z.string().prefault('完好在身'),
      穿法或所在: z.string().prefault('茶几上未拆封，两双：黑丝与深灰开裆'),
    }).prefault({}),
    穿着状态: z.object({
      发型: z.string().prefault('半干长发散在脸颊与脑后'),
      妆容: z.string().prefault('洗完澡素颜'),
      上衣: z.string().prefault('<user>的白色宽大旧T恤'),
      胸罩: z.string().prefault('未穿/真空'),
      下装: z.string().prefault('未穿外裤/两条光腿搭在<user>腿上'),
      内裤: z.string().prefault('黑色无痕内裤/从T恤下摆隐约露出一线'),
      鞋子: z.string().prefault('未穿/光脚'),
    }).prefault({}),
    当前位置: z.string().prefault('锦绣御园802室客厅地毯'),
    当前活动: z.string().prefault('盘腿坐在茶几旁把双腿搭在<user>腿上让他揉腿'),
  }).prefault({}),

  安碧如经历: z.object({
    口舌: z.object({
      人数: z.coerce.number().prefault(0),
      次数: z.coerce.number().prefault(0),
      饮精_本次: z.coerce.number().prefault(0),
      饮精_累计: z.coerce.number().prefault(0),
      描述: z.string().prefault('唇色红/只含过<user>'),
    }).prefault({}),
    胸部: z.object({
      人数: z.coerce.number().prefault(0),
      次数: z.coerce.number().prefault(0),
      射胸_本次: z.coerce.number().prefault(0),
      射胸_累计: z.coerce.number().prefault(0),
      描述: z.string().prefault('C罩杯圆润/只被<user>碰过'),
    }).prefault({}),
    丝脚: z.object({
      人数: z.coerce.number().prefault(0),
      次数: z.coerce.number().prefault(0),
      射丝脚_本次: z.coerce.number().prefault(0),
      射丝脚_累计: z.coerce.number().prefault(0),
      描述: z.string().prefault('脚踝细/裸粉色甲油/只配合过<user>'),
    }).prefault({}),
    逼穴: z.object({
      人数: z.coerce.number().prefault(0),
      次数: z.coerce.number().prefault(0),
      内射_本次: z.coerce.number().prefault(0),
      内射_累计: z.coerce.number().prefault(0),
      描述: z.string().prefault('内壁紧致/只接纳过<user>'),
    }).prefault({}),
    子宫: z.object({
      人数: z.coerce.number().prefault(0),
      次数: z.coerce.number().prefault(0),
      灌精_本次: z.coerce.number().prefault(0),
      灌精_累计: z.coerce.number().prefault(0),
      描述: z.string().prefault('位置正常/非常敏感'),
    }).prefault({}),
    潮吹次数: z.object({
      本次: z.coerce.number().prefault(0),
      累计: z.coerce.number().prefault(0),
      单次最高: z.coerce.number().prefault(0),
    }).prefault({}),
    高潮次数: z.object({
      本次: z.coerce.number().prefault(0),
      累计: z.coerce.number().prefault(0),
      单次最高: z.coerce.number().prefault(0),
    }).prefault({}),
    全身精液: z.object({
      本次被射: z.coerce.number().prefault(0),
      历史累计: z.coerce.number().prefault(0),
    }).prefault({}),
    避孕状态: z.string().prefault('常态口服避孕药/有防护'),
  }).prefault({}),
});

export type Schema = z.output<typeof Schema>;