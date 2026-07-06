import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlertTriangle,
  Banknote,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Clock3,
  DatabaseZap,
  FileCheck2,
  Filter,
  KeyRound,
  Landmark,
  LayoutDashboard,
  ListChecks,
  LockKeyhole,
  LogOut,
  Play,
  RefreshCcw,
  Search,
  Settings2,
  ShieldAlert,
  SlidersHorizontal,
  UserRoundCog,
  WalletCards,
  XCircle
} from 'lucide-react';
import './styles.css';

const roles = ['运营', '运营总监', '财务', '清算'];

const menu = [
  ['dashboard', '业务看板', BarChart3],
  ['workbench', '垫资工作台', LayoutDashboard],
  ['order', '客户下单提示', Search],
  ['batch', '借款预处理批次', ClipboardCheck],
  ['loanPlans', '借款计划管理', ListChecks],
  ['repayPlans', '还款计划管理', FileCheck2],
  ['execution', '借款执行管理', Play],
  ['repayment', '还款管理', WalletCards],
  ['blacklist', '产品/管理人黑名单', ShieldAlert],
  ['limits', '银行额度管理', Landmark],
  ['bankParams', '垫资行参数管理', Settings2],
  ['investorParams', '投资者参数配置', SlidersHorizontal],
  ['exceptions', '差错处理中心', AlertTriangle]
];

const banks = [
  { name: '浦江银行', total: 8000, used: 3650, type: '日内/隔日', fee: '2.80%', rule: '货币基金 + 白名单管理人' },
  { name: '华东银行', total: 6000, used: 2100, type: '日内', fee: '0.00%', rule: '不限产品，单笔≤1000万' },
  { name: '联合银行', total: 5000, used: 3380, type: '隔日', fee: '3.20%', rule: '基金代码白名单' }
];

const initialTrades = [
  {
    id: 'RD202607050001',
    investor: '陈晓宁',
    investorType: '个人',
    channel: '个人APP',
    tradeType: '超级转换',
    product: '现金添利A',
    code: '000618',
    manager: '安启基金',
    fundType: '货币基金',
    timing: '确认日垫资',
    bankLoanType: '隔日垫资',
    estimate: 680,
    confirmed: 672.35,
    amountSource: '确认金额',
    bank: '浦江银行',
    status: '待借款',
    repayStatus: '待回款',
    scenario: '货币基金确认日垫资，使用隔日垫资'
  },
  {
    id: 'RD202607050002',
    investor: '青禾资本有限公司',
    investorType: '机构',
    channel: '机构Web',
    tradeType: '普通赎回',
    product: '稳健配置三号',
    code: '970088',
    manager: '北辰资管',
    fundType: '非货币基金',
    timing: '到账日垫资',
    bankLoanType: '日内垫资',
    estimate: 920,
    confirmed: null,
    amountSource: '预估金额',
    bank: '华东银行',
    status: '待借款',
    repayStatus: '待回款',
    scenario: '非货币基金到账日垫资，使用日内垫资'
  },
  {
    id: 'RD202607050003',
    investor: '上海启明咨询',
    investorType: '机构',
    channel: '恒生O32',
    tradeType: '普通赎回',
    product: '盛元成长精选',
    code: '006610',
    manager: '盛元基金',
    fundType: '非货币基金',
    timing: '不垫资',
    bankLoanType: '-',
    estimate: 430,
    confirmed: null,
    amountSource: '-',
    bank: '-',
    status: '黑名单拦截',
    repayStatus: '-',
    scenario: '命中管理人黑名单，仅提示不支持提前到账'
  },
  {
    id: 'RD202607050004',
    investor: '刘雨辰',
    investorType: '个人',
    channel: '个人APP',
    tradeType: '普通赎回',
    product: '月月享短债',
    code: '012345',
    manager: '安启基金',
    fundType: '非货币基金',
    timing: '到账日垫资',
    bankLoanType: '日内垫资',
    estimate: 120,
    confirmed: 118.42,
    amountSource: '确认金额',
    bank: '华东银行',
    status: '待借款',
    repayStatus: '待回款',
    scenario: '已确认，执行前用确认金额替换预估金额'
  },
  {
    id: 'RD202607050005',
    investor: '星澜资产管理',
    investorType: '机构',
    channel: '恒生O45',
    tradeType: '超级转换',
    product: '现金添利B',
    code: '000619',
    manager: '安启基金',
    fundType: '货币基金',
    timing: '确认日垫资',
    bankLoanType: '隔日垫资',
    estimate: 980,
    confirmed: null,
    amountSource: '预估金额',
    bank: '联合银行',
    status: '待借款',
    repayStatus: '待回款',
    scenario: '未确认，T+1继续按预估金额借款'
  }
];

const blacklist = [
  { type: '管理人', target: '盛元基金', reason: '算法评分触发：回款稳定性不足', source: '算法更新', effective: '2026-07-05', status: '生效中' },
  { type: '产品', target: '006610 盛元成长精选', reason: '近30日延期赎回比例偏高', source: '算法更新', effective: '2026-07-05', status: '生效中' },
  { type: '产品', target: '161725 招商中证白酒', reason: '人工暂停提前到账', source: '人工维护', effective: '2026-07-01', status: '生效中' }
];

const bankParams = [
  {
    bank: '浦江银行',
    status: '启用',
    intradayApi: '支持',
    overnightApi: '支持',
    repayMode: '主动还款至指定账户',
    paymentAccount: '监管户 6102 **** 8821',
    repayAccount: '浦江银行还款户 9201 **** 1029',
    feeMode: '按年化费率',
    dayCount: '360',
    intradayFee: '1.60%',
    overnightFee: '2.80%',
    productRule: '货币基金 + 管理人白名单',
    cutoff: '09:45 借款 / 16:30 还款'
  },
  {
    bank: '华东银行',
    status: '启用',
    intradayApi: '支持',
    overnightApi: '不支持',
    repayMode: '专用账户定时扣款',
    paymentAccount: '监管户 6102 **** 8821',
    repayAccount: '华东银行专用户 7310 **** 5568',
    feeMode: '免收费',
    dayCount: '365',
    intradayFee: '0.00%',
    overnightFee: '-',
    productRule: '不限产品，开放式校验',
    cutoff: '10:15 借款 / 15:50 扣款'
  },
  {
    bank: '联合银行',
    status: '暂停新增',
    intradayApi: '不支持',
    overnightApi: '支持',
    repayMode: '主动还款至指定账户',
    paymentAccount: '监管户 6102 **** 8821',
    repayAccount: '联合银行还款户 8008 **** 3017',
    feeMode: '按年化费率',
    dayCount: '360',
    intradayFee: '-',
    overnightFee: '3.20%',
    productRule: '基金代码白名单',
    cutoff: '09:30 借款 / T+1 11:00还款'
  }
];

const investorParams = [
  { investor: '陈晓宁', type: '个人', channel: '个人APP', moneyConfirm: '开', moneyArrival: '关', nonMoneyConfirm: '关', nonMoneyArrival: '开', superSwitch: '开', agreement: '已签署', updatedBy: '运营01' },
  { investor: '青禾资本有限公司', type: '机构', channel: '机构Web', moneyConfirm: '关', moneyArrival: '开', nonMoneyConfirm: '关', nonMoneyArrival: '开', superSwitch: '开', agreement: '已签署', updatedBy: '运营02' },
  { investor: '上海启明咨询', type: '机构', channel: '恒生O32', moneyConfirm: '开', moneyArrival: '开', nonMoneyConfirm: '关', nonMoneyArrival: '关', superSwitch: '关', agreement: '已签署', updatedBy: '清算01' },
  { investor: '刘雨辰', type: '个人', channel: '个人APP', moneyConfirm: '关', moneyArrival: '开', nonMoneyConfirm: '关', nonMoneyArrival: '开', superSwitch: '关', agreement: '已签署', updatedBy: '运营01' },
  { investor: '星澜资产管理', type: '机构', channel: '恒生O45', moneyConfirm: '开', moneyArrival: '关', nonMoneyConfirm: '开', nonMoneyArrival: '关', superSwitch: '开', agreement: '已签署', updatedBy: '运营总监' }
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [active, setActive] = useState('dashboard');
  const [role, setRole] = useState('运营');
  const [batchStage, setBatchStage] = useState('待运营审核');
  const [trades, setTrades] = useState(initialTrades);
  const [selected, setSelected] = useState(initialTrades[0]);

  const eligibleTrades = trades.filter(t => t.status !== '黑名单拦截');
  const totalAmount = eligibleTrades.reduce((sum, t) => sum + (t.confirmed ?? t.estimate), 0);
  const approved = batchStage === '审批通过' || batchStage === '已锁定' || batchStage === '执行完成';

  function approve() {
    if (batchStage === '待运营审核' && role === '运营') setBatchStage('待运营总监审核');
    else if (batchStage === '待运营总监审核' && role === '运营总监') setBatchStage('待财务审核');
    else if (batchStage === '待财务审核' && role === '财务') setBatchStage('审批通过');
  }

  function runExecution() {
    if (!approved) return;
    setBatchStage('执行完成');
    setTrades(items => items.map(t => t.status === '待借款' ? { ...t, status: '已放款', repayStatus: '待回款' } : t));
  }

  function markPaid() {
    setTrades(items => items.map(t => t.status === '已放款' ? { ...t, status: '付款成功' } : t));
  }

  function markRepaid() {
    setTrades(items => items.map(t => t.status !== '黑名单拦截' ? { ...t, status: '已关闭', repayStatus: '还款成功' } : t));
  }

  const context = { active, setActive, role, setRole, batchStage, approve, runExecution, markPaid, markRepaid, trades, setTrades, selected, setSelected, totalAmount, approved };

  if (!loggedIn) {
    return <LoginPage role={role} setRole={setRole} onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandMark">垫</div>
          <div>
            <strong>赎回垫资中台</strong>
            <span>业务评审原型</span>
          </div>
        </div>
        <nav>
          {menu.map(([key, label, Icon]) => (
            <button key={key} className={active === key ? 'nav active' : 'nav'} onClick={() => setActive(key)}>
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main>
        <header className="topbar">
          <div>
            <h1>{menu.find(([key]) => key === active)?.[1]}</h1>
            <p>交易日 2026-07-06 · T 日 16:00 批次预处理 · T+1 自动借款演示</p>
          </div>
          <div className="roleSwitch">
            {roles.map(item => (
              <button key={item} className={role === item ? 'seg on' : 'seg'} onClick={() => setRole(item)}>
                <UserRoundCog size={15} />{item}
              </button>
            ))}
            <button className="seg" onClick={() => setLoggedIn(false)}><LogOut size={15} />退出</button>
          </div>
        </header>
        <Content {...context} />
      </main>
    </div>
  );
}

function Content(props) {
  const pages = {
    dashboard: <Dashboard {...props} />,
    workbench: <Workbench {...props} />,
    order: <OrderHint />,
    batch: <Batch {...props} />,
    loanPlans: <LoanPlans {...props} />,
    repayPlans: <RepayPlans {...props} />,
    execution: <Execution {...props} />,
    repayment: <Repayment {...props} />,
    blacklist: <Blacklist />,
    limits: <Limits />,
    bankParams: <BankParams />,
    investorParams: <InvestorParams />,
    exceptions: <Exceptions {...props} />
  };
  return pages[props.active];
}

function LoginPage({ role, setRole, onLogin }) {
  return (
    <section className="loginPage">
      <div className="loginPanel">
        <div className="loginBrand">
          <div className="brandMark">垫</div>
          <div>
            <h1>赎回垫资服务中台</h1>
            <p>面向开发、测试、业务评审的高保真流程原型</p>
          </div>
        </div>
        <div className="loginForm">
          <label>登录角色</label>
          <div className="loginRoles">
            {roles.map(item => (
              <button key={item} className={role === item ? 'roleCard on' : 'roleCard'} onClick={() => setRole(item)}>
                <UserRoundCog size={18} />
                <span>{item}</span>
              </button>
            ))}
          </div>
          <label>用户名</label>
          <div className="inputLike">demo_{role}</div>
          <label>密码</label>
          <div className="inputLike password"><KeyRound size={16} />••••••••</div>
          <button className="loginButton" onClick={onLogin}>进入中台</button>
        </div>
      </div>
      <div className="loginAside">
        <h2>今日演示链路</h2>
        <Timeline items={['下单提示', '16:00生成批次', '三级审批', 'T+1金额更新', '银行借款', '投资者付款', 'TA回款', '银行还款']} current={1} />
        <div className="loginStats">
          <Kpi icon={CircleDollarSign} label="预处理金额" value="2690.77 万" tone="green" />
          <Kpi icon={ShieldAlert} label="黑名单提示" value="1 笔" tone="red" />
        </div>
      </div>
    </section>
  );
}

function Dashboard({ trades, batchStage, totalAmount }) {
  const closed = trades.filter(t => t.status === '已关闭').length;
  return (
    <section className="page">
      <div className="kpis">
        <Kpi icon={CircleDollarSign} label="预处理垫资金额" value={`${totalAmount.toFixed(2)} 万`} tone="green" />
        <Kpi icon={Clock3} label="批次状态" value={batchStage} tone="blue" />
        <Kpi icon={Banknote} label="银行额度使用率" value="45.1%" tone="amber" />
        <Kpi icon={AlertTriangle} label="待处理差错" value="3 笔" tone="red" />
      </div>
      <div className="grid two">
        <Panel title="业务链路进度">
          <Timeline items={['下单提示', '16:00生成批次', '三级审批', 'T+1金额更新', '银行借款', '监管户入账', '投资者付款', 'TA回款', '银行还款']} current={closed ? 8 : batchStage === '执行完成' ? 5 : batchStage === '审批通过' ? 3 : 2} />
        </Panel>
        <Panel title="必要业务数据">
          <MetricRows rows={[
            ['超级转换优先金额', '1,652.35 万'],
            ['普通赎回金额', '1,158.42 万'],
            ['确认金额来源', '2 笔'],
            ['预估金额来源', '2 笔'],
            ['黑名单提示', '1 笔'],
            ['日内垫资预计还款', '当日下午 TA 回款后']
          ]} />
        </Panel>
      </div>
      <Panel title="三类交易样例">
        <TradeTable trades={trades} compact />
      </Panel>
    </section>
  );
}

function Workbench({ batchStage, totalAmount, role, approve, runExecution, markPaid, markRepaid }) {
  return (
    <section className="page">
      <div className="actionStrip">
        <StatusBadge status={batchStage} />
        <span>当前角色：{role}</span>
        <button className="primary" onClick={approve}><CheckCircle2 size={16} />审核通过</button>
        <button onClick={runExecution}><Play size={16} />T+1执行借款</button>
        <button onClick={markPaid}><WalletCards size={16} />确认付款</button>
        <button onClick={markRepaid}><FileCheck2 size={16} />完成还款</button>
      </div>
      <div className="kpis">
        <Kpi icon={ClipboardCheck} label="待审批批次" value={batchStage.includes('待') ? '1 个' : '0 个'} tone="blue" />
        <Kpi icon={CircleDollarSign} label="待执行金额" value={`${totalAmount.toFixed(2)} 万`} tone="green" />
        <Kpi icon={DatabaseZap} label="监管户待确认" value="2,810.77 万" tone="amber" />
        <Kpi icon={ShieldAlert} label="风控拦截" value="1 笔" tone="red" />
      </div>
      <Panel title="今日任务">
        <div className="taskGrid">
          {['批次审批', '金额更新复核', '银行借款执行', '监管户入账确认', 'TA回款核对', '还款结果登记'].map((item, index) => (
            <div className="task" key={item}>
              <span>{index + 1}</span>
              <strong>{item}</strong>
              <small>{index < 2 ? '需人工关注' : '系统自动推进，异常转差错'}</small>
            </div>
          ))}
        </div>
      </Panel>
    </section>
  );
}

function OrderHint() {
  return (
    <section className="page orderPage">
      <div className="phone">
        <h3>赎回下单</h3>
        <label>交易标的</label>
        <div className="selectLine">006610 盛元成长精选</div>
        <label>赎回份额</label>
        <div className="selectLine">全部赎回 · 预计 430.00 万</div>
        <div className="warning">
          <AlertTriangle size={18} />
          <div>
            <strong>该产品不支持提前赎回到账</strong>
            <p>原因：管理人“盛元基金”命中垫资黑名单。您仍可正常提交赎回交易。</p>
          </div>
        </div>
        <button className="submit">提交赎回申请</button>
      </div>
      <Panel title="前置提示规则">
        <MetricRows rows={[
          ['查询维度', '产品代码、管理人'],
          ['黑名单来源', '指定算法定期更新 + 人工维护'],
          ['提示影响', '仅影响提前到账提示，不阻断赎回下单'],
          ['最终垫资', '仍以计划审批、额度、银行准入为准']
        ]} />
      </Panel>
    </section>
  );
}

function Batch({ batchStage, role, approve, trades, totalAmount }) {
  return (
    <section className="page">
      <div className="batchHero">
        <div>
          <StatusBadge status={batchStage} />
          <h2>BP202607050001 · 下一个交易日借款预处理批次</h2>
          <p>生成时间 2026-07-05 16:00 · 批次审批 · 审批通过后 T+1 自动执行</p>
        </div>
        <button className="primary" onClick={approve}><CheckCircle2 size={16} />当前角色审核通过</button>
      </div>
      <div className="grid three">
        <Panel title="批次金额"><BigNumber value={`${totalAmount.toFixed(2)} 万`} sub="不含黑名单拦截交易" /></Panel>
        <Panel title="审批链路"><ApprovalFlow stage={batchStage} role={role} /></Panel>
        <Panel title="金额来源"><MetricRows rows={[['确认金额', '2 笔'], ['预估金额', '2 笔'], ['黑名单拦截', '1 笔']]} /></Panel>
      </div>
      <Panel title="批次明细">
        <TradeTable trades={trades} />
      </Panel>
    </section>
  );
}

function LoanPlans({ trades, setSelected }) {
  return <PlanPage title="借款计划列表" trades={trades} setSelected={setSelected} mode="loan" />;
}

function RepayPlans({ trades, setSelected }) {
  return <PlanPage title="还款计划列表" trades={trades} setSelected={setSelected} mode="repay" />;
}

function PlanPage({ title, trades, setSelected, mode }) {
  return (
    <section className="page">
      <Panel title={title} toolbar={<button><Filter size={16} />筛选</button>}>
        <table>
          <thead>
            <tr>
              <th>计划编号</th><th>投资者</th><th>产品</th><th>垫资时点</th><th>银行类型</th><th>{mode === 'loan' ? '借款金额' : '还款金额'}</th><th>状态</th><th></th>
            </tr>
          </thead>
          <tbody>
            {trades.map(t => (
              <tr key={t.id}>
                <td>{mode === 'loan' ? 'LP' : 'RP'}{t.id.slice(-6)}</td>
                <td>{t.investor}</td>
                <td>{t.product}</td>
                <td>{t.timing}</td>
                <td>{t.bankLoanType}</td>
                <td>{t.status === '黑名单拦截' ? '-' : `${(t.confirmed ?? t.estimate).toFixed(2)} 万`}</td>
                <td><StatusBadge status={mode === 'loan' ? t.status : t.repayStatus} /></td>
                <td><button onClick={() => setSelected(t)}>详情<ChevronRight size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </section>
  );
}

function Execution({ trades, runExecution }) {
  return (
    <section className="page">
      <div className="actionStrip">
        <button className="primary" onClick={runExecution}><Play size={16} />执行银行借款</button>
        <span>执行前自动更新确认金额；未确认交易继续使用预估金额。</span>
      </div>
      <Panel title="银行借款执行批次">
        <TradeTable trades={trades.filter(t => t.status !== '黑名单拦截')} compact />
      </Panel>
      <div className="grid three">
        {banks.map(bank => <BankCard key={bank.name} bank={bank} />)}
      </div>
    </section>
  );
}

function Repayment({ trades, markRepaid }) {
  return (
    <section className="page">
      <div className="actionStrip">
        <button className="primary" onClick={markRepaid}><FileCheck2 size={16} />登记还款成功</button>
        <span>到账日垫资为日内还款；确认日垫资可按银行规则隔日还款。</span>
      </div>
      <Panel title="还款批次 RB202607060001">
        <table>
          <thead><tr><th>银行</th><th>还款方式</th><th>应还金额</th><th>费用</th><th>回款状态</th><th>还款状态</th></tr></thead>
          <tbody>
            <tr><td>浦江银行</td><td>主动还款</td><td>672.35 万</td><td>0.10 万</td><td>TA总体回款已到账</td><td><StatusBadge status="待还款" /></td></tr>
            <tr><td>华东银行</td><td>指定账户扣款</td><td>1,038.42 万</td><td>0.00 万</td><td>下午到账待核对</td><td><StatusBadge status="等待银行扣款" /></td></tr>
            <tr><td>联合银行</td><td>主动还款</td><td>980.00 万</td><td>0.26 万</td><td>待回款</td><td><StatusBadge status="待回款" /></td></tr>
          </tbody>
        </table>
      </Panel>
    </section>
  );
}

function Blacklist() {
  return (
    <section className="page">
      <Panel title="产品/管理人黑名单" toolbar={<button><RefreshCcw size={16} />算法更新</button>}>
        <table>
          <thead><tr><th>维度</th><th>对象</th><th>原因</th><th>来源</th><th>生效日</th><th>状态</th></tr></thead>
          <tbody>{blacklist.map(item => <tr key={item.target}><td>{item.type}</td><td>{item.target}</td><td>{item.reason}</td><td>{item.source}</td><td>{item.effective}</td><td><StatusBadge status={item.status} /></td></tr>)}</tbody>
        </table>
      </Panel>
    </section>
  );
}

function Limits() {
  return (
    <section className="page">
      <div className="grid three">
        {banks.map(bank => <BankCard key={bank.name} bank={bank} />)}
      </div>
      <Panel title="额度规则">
        <MetricRows rows={[
          ['额度池', '个人与机构共用同一家银行总额度'],
          ['交易优先级', '超级转换 > 普通赎回'],
          ['单笔限额', '1000 万以内'],
          ['产品准入', '基金代码白名单 / 管理人白名单 / 不限制']
        ]} />
      </Panel>
    </section>
  );
}

function BankParams() {
  return (
    <section className="page">
      <div className="kpis">
        <Kpi icon={Landmark} label="接入垫资行" value="3 家" tone="blue" />
        <Kpi icon={DatabaseZap} label="支持日内接口" value="2 家" tone="green" />
        <Kpi icon={Clock3} label="支持隔日接口" value="2 家" tone="amber" />
        <Kpi icon={AlertTriangle} label="暂停新增" value="1 家" tone="red" />
      </div>
      <Panel title="垫资行参数列表" toolbar={<button><Settings2 size={16} />新增参数</button>}>
        <table>
          <thead>
            <tr>
              <th>垫资行</th><th>状态</th><th>接口能力</th><th>还款方式</th><th>费用规则</th><th>准入规则</th><th>时间窗口</th>
            </tr>
          </thead>
          <tbody>
            {bankParams.map(item => (
              <tr key={item.bank}>
                <td>{item.bank}<small>{item.paymentAccount}</small></td>
                <td><StatusBadge status={item.status} /></td>
                <td>日内：{item.intradayApi}<small>隔日：{item.overnightApi}</small></td>
                <td>{item.repayMode}<small>{item.repayAccount}</small></td>
                <td>{item.feeMode}<small>日内 {item.intradayFee} / 隔日 {item.overnightFee} / {item.dayCount}天</small></td>
                <td>{item.productRule}</td>
                <td>{item.cutoff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <div className="grid two">
        <Panel title="参数配置区">
          <div className="formGrid">
            <Field label="垫资行名称" value="浦江银行" />
            <Field label="单笔上限" value="1000 万" />
            <Field label="日内垫资接口" value="启用 / loanIntradayApply" />
            <Field label="隔日垫资接口" value="启用 / loanOvernightApply" />
            <Field label="借款入账账户" value="我方主监管户" />
            <Field label="还款账户模式" value="主动还款至银行指定账户" />
            <Field label="产品准入模式" value="管理人白名单 + 货币基金" />
            <Field label="费用承担方" value="代销机构" />
          </div>
        </Panel>
        <Panel title="审批与留痕">
          <Timeline items={['参数编辑', '运营复核', '财务确认', '生效发布']} current={1} />
          <MetricRows rows={[
            ['最近更新人', '运营01'],
            ['最近更新时间', '2026-07-06 10:28'],
            ['变更内容', '隔日年化费率 2.60% 调整为 2.80%'],
            ['生效策略', '次一交易日生效']
          ]} />
        </Panel>
      </div>
    </section>
  );
}

function InvestorParams() {
  return (
    <section className="page">
      <div className="actionStrip">
        <button className="primary"><SlidersHorizontal size={16} />批量配置</button>
        <button><RefreshCcw size={16} />同步代销系统参数</button>
        <span>参数按投资者维度维护，作为借款计划生成和准入判断的重要输入。</span>
      </div>
      <Panel title="投资者垫资参数">
        <table>
          <thead>
            <tr>
              <th>投资者</th><th>类型/渠道</th><th>货币确认日</th><th>货币到账日</th><th>非货确认日</th><th>非货到账日</th><th>超级转换</th><th>协议状态</th><th>更新人</th>
            </tr>
          </thead>
          <tbody>
            {investorParams.map(item => (
              <tr key={item.investor}>
                <td>{item.investor}</td>
                <td>{item.type}<small>{item.channel}</small></td>
                <td><SwitchBadge value={item.moneyConfirm} /></td>
                <td><SwitchBadge value={item.moneyArrival} /></td>
                <td><SwitchBadge value={item.nonMoneyConfirm} /></td>
                <td><SwitchBadge value={item.nonMoneyArrival} /></td>
                <td><SwitchBadge value={item.superSwitch} /></td>
                <td><StatusBadge status={item.agreement} /></td>
                <td>{item.updatedBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <div className="grid two">
        <Panel title="参数编辑示例">
          <div className="formGrid">
            <Field label="投资者" value="陈晓宁 / 个人APP" />
            <Field label="货币基金确认日垫资" value="开启" />
            <Field label="货币基金到账日垫资" value="关闭" />
            <Field label="非货币基金确认日垫资" value="关闭" />
            <Field label="非货币基金到账日垫资" value="开启" />
            <Field label="超级转换开关" value="开启" />
          </div>
        </Panel>
        <Panel title="规则说明">
          <MetricRows rows={[
            ['确认日垫资', '可使用日内或隔日垫资'],
            ['到账日垫资', '固定使用日内垫资'],
            ['超级转换', '额度分配优先于普通赎回'],
            ['协议校验', '未签署垫资服务协议不得生成可执行计划']
          ]} />
        </Panel>
      </div>
    </section>
  );
}

function Exceptions({ trades }) {
  const rows = [
    ['EX20260706001', '付款失败', '借款成功但投资者原卡限额失败', '待清算处理'],
    ['EX20260706002', '回款不足', '管理人部分回款，需差额隔日垫资', '待财务确认'],
    ['EX20260706003', '银行超时', '联合银行放款查询接口超时', '系统重试中']
  ];
  return (
    <section className="page">
      <Panel title="差错处理列表">
        <table>
          <thead><tr><th>差错号</th><th>类型</th><th>说明</th><th>状态</th><th>处理</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><StatusBadge status={r[3]} /></td><td><button><LockKeyhole size={15} />处理</button></td></tr>)}</tbody>
        </table>
      </Panel>
      <Panel title="关联交易">
        <TradeTable trades={trades.slice(0, 3)} compact />
      </Panel>
    </section>
  );
}

function Kpi({ icon: Icon, label, value, tone }) {
  return <div className={`kpi ${tone}`}><Icon size={21} /><span>{label}</span><strong>{value}</strong></div>;
}

function Panel({ title, toolbar, children }) {
  return <section className="panel"><div className="panelHead"><h2>{title}</h2><div>{toolbar}</div></div>{children}</section>;
}

function StatusBadge({ status }) {
  const danger = ['黑名单拦截', '准入失败', '付款失败', '异常', '待清算处理'].includes(status);
  const good = ['审批通过', '执行完成', '付款成功', '还款成功', '已关闭', '生效中', '已签署', '启用'].includes(status);
  return <span className={`badge ${danger ? 'danger' : good ? 'good' : 'wait'}`}>{status}</span>;
}

function Field({ label, value }) {
  return (
    <div className="field">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SwitchBadge({ value }) {
  return <span className={value === '开' ? 'switchBadge on' : 'switchBadge'}>{value}</span>;
}

function TradeTable({ trades, compact = false }) {
  return (
    <table>
      <thead>
        <tr><th>交易编号</th><th>投资者</th><th>交易类型</th><th>产品</th><th>场景</th><th>金额</th><th>银行</th><th>状态</th></tr>
      </thead>
      <tbody>
        {trades.map(t => (
          <tr key={t.id}>
            <td>{t.id}</td><td>{t.investor}<small>{t.investorType} · {t.channel}</small></td><td>{t.tradeType}</td><td>{t.product}<small>{t.code} · {t.manager}</small></td><td>{compact ? t.timing : t.scenario}</td><td>{t.status === '黑名单拦截' ? '-' : `${(t.confirmed ?? t.estimate).toFixed(2)} 万`}<small>{t.amountSource}</small></td><td>{t.bank}</td><td><StatusBadge status={t.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Timeline({ items, current }) {
  return <div className="timeline">{items.map((item, i) => <div key={item} className={i <= current ? 'step done' : 'step'}><span>{i + 1}</span><p>{item}</p></div>)}</div>;
}

function MetricRows({ rows }) {
  return <div className="metrics">{rows.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}</div>;
}

function BigNumber({ value, sub }) {
  return <div className="bigNumber"><strong>{value}</strong><span>{sub}</span></div>;
}

function ApprovalFlow({ stage, role }) {
  const steps = ['待运营审核', '待运营总监审核', '待财务审核', '审批通过'];
  const idx = steps.indexOf(stage);
  return <div className="approval">{steps.map((s, i) => <div key={s} className={i <= idx ? 'pass' : ''}><CheckCircle2 size={16} /><span>{s}</span></div>)}<small>当前角色：{role}</small></div>;
}

function BankCard({ bank }) {
  const pct = Math.round(bank.used / bank.total * 100);
  return (
    <Panel title={bank.name}>
      <div className="bankCard">
        <div className="meter"><i style={{ width: `${pct}%` }} /></div>
        <MetricRows rows={[
          ['总额度', `${bank.total} 万`],
          ['已用额度', `${bank.used} 万`],
          ['可用额度', `${bank.total - bank.used} 万`],
          ['支持类型', bank.type],
          ['年化费率', bank.fee],
          ['准入规则', bank.rule]
        ]} />
      </div>
    </Panel>
  );
}

createRoot(document.getElementById('root')).render(<App />);
