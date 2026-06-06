"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDatabase = initDatabase;
exports.getDb = getDb;
var Database = require("better-sqlite3");
var path = require("path");
var bcrypt = require("bcryptjs");
var uuidv4 = require("uuid").v4;
var db;
function initDatabase() {
    var dbPath = path.join(__dirname, "../data/civichub.db");
    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    createTables();
    seedData();
    return db;
}
function getDb() {
    return db;
}
function createTables() {
    db.exec("\n    CREATE TABLE IF NOT EXISTS users (\n      id TEXT PRIMARY KEY,\n      username TEXT UNIQUE NOT NULL,\n      password TEXT NOT NULL,\n      name TEXT NOT NULL,\n      role TEXT NOT NULL,\n      district_id TEXT,\n      department_id TEXT,\n      phone TEXT,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n    );\n\n    CREATE TABLE IF NOT EXISTS districts (\n      id TEXT PRIMARY KEY,\n      name TEXT NOT NULL,\n      code TEXT UNIQUE NOT NULL,\n      description TEXT,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n    );\n\n    CREATE TABLE IF NOT EXISTS departments (\n      id TEXT PRIMARY KEY,\n      name TEXT NOT NULL,\n      code TEXT UNIQUE NOT NULL,\n      description TEXT,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n    );\n\n    CREATE TABLE IF NOT EXISTS appeals (\n      id TEXT PRIMARY KEY,\n      title TEXT NOT NULL,\n      content TEXT NOT NULL,\n      type TEXT NOT NULL,\n      source TEXT NOT NULL,\n      submitter_name TEXT,\n      submitter_phone TEXT,\n      submitter_id TEXT,\n      status TEXT NOT NULL DEFAULT 'pending',\n      priority TEXT NOT NULL DEFAULT 'normal',\n      district_id TEXT NOT NULL,\n      current_handler_id TEXT,\n      current_department_id TEXT,\n      resolution_channel TEXT,\n      expected_deadline DATETIME,\n      actual_completed_at DATETIME,\n      satisfaction_score INTEGER,\n      satisfaction_comment TEXT,\n      need_rework INTEGER DEFAULT 0,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,\n      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP\n    );\n\n    CREATE TABLE IF NOT EXISTS appeal_flows (\n      id TEXT PRIMARY KEY,\n      appeal_id TEXT NOT NULL,\n      action TEXT NOT NULL,\n      from_status TEXT,\n      to_status TEXT,\n      handler_id TEXT,\n      handler_name TEXT,\n      handler_role TEXT,\n      department_id TEXT,\n      department_name TEXT,\n      comment TEXT,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n    );\n\n    CREATE TABLE IF NOT EXISTS appeal_coordination (\n      id TEXT PRIMARY KEY,\n      appeal_id TEXT NOT NULL,\n      from_department_id TEXT,\n      to_department_id TEXT,\n      coordinator_id TEXT,\n      status TEXT NOT NULL DEFAULT 'pending',\n      request_content TEXT,\n      response_content TEXT,\n      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,\n      responded_at DATETIME\n    );\n\n    CREATE INDEX IF NOT EXISTS idx_appeals_status ON appeals(status);\n    CREATE INDEX IF NOT EXISTS idx_appeals_district ON appeals(district_id);\n    CREATE INDEX IF NOT EXISTS idx_appeals_type ON appeals(type);\n    CREATE INDEX IF NOT EXISTS idx_flows_appeal ON appeal_flows(appeal_id);\n  ");
}
function seedData() {
    var userCount = db.prepare("SELECT COUNT(*) as count FROM users").get();
    if (userCount.count > 0)
        return;
    var districts = [
        { id: "dst_001", name: "鸡冠区", code: "jgxq" },
        { id: "dst_002", name: "恒山区", code: "hsxq" },
        { id: "dst_003", name: "滴道区", code: "ddxq" },
        { id: "dst_004", name: "梨树区", code: "lsxq" },
        { id: "dst_005", name: "城子河区", code: "czhxq" },
        { id: "dst_006", name: "麻山区", code: "msxq" },
        { id: "dst_007", name: "鸡东县", code: "jdx" },
        { id: "dst_008", name: "虎林市", code: "hls" },
        { id: "dst_009", name: "密山市", code: "mss" },
    ];
    var departments = [
        { id: "dept_001", name: "信访局", code: "xfj" },
        { id: "dept_002", name: "公安局", code: "gaj" },
        { id: "dept_003", name: "民政局", code: "mzj" },
        { id: "dept_004", name: "人力资源和社会保障局", code: "rsj" },
        { id: "dept_005", name: "自然资源局", code: "zrzyj" },
        { id: "dept_006", name: "住房和城乡建设局", code: "zjj" },
        { id: "dept_007", name: "市场监督管理局", code: "scjgj" },
        { id: "dept_008", name: "卫生健康委员会", code: "wjw" },
        { id: "dept_009", name: "司法局", code: "sifaju" },
        { id: "dept_010", name: "人民调解委员会", code: "rmtj" },
    ];
    var hashedPassword = bcrypt.hashSync("123456", 10);
    var users = [
        {
            id: "usr_001",
            username: "admin",
            password: hashedPassword,
            name: "张市长",
            role: "city_admin",
            phone: "13800000001",
        },
        {
            id: "usr_002",
            username: "jiguan",
            password: hashedPassword,
            name: "李主任",
            role: "district_center",
            district_id: "dst_001",
            phone: "13800000002",
        },
        {
            id: "usr_003",
            username: "hengshan",
            password: hashedPassword,
            name: "王主任",
            role: "district_center",
            district_id: "dst_002",
            phone: "13800000003",
        },
        {
            id: "usr_004",
            username: "didao",
            password: hashedPassword,
            name: "赵主任",
            role: "district_center",
            district_id: "dst_003",
            phone: "13800000004",
        },
        {
            id: "usr_005",
            username: "lishu",
            password: hashedPassword,
            name: "刘主任",
            role: "district_center",
            district_id: "dst_004",
            phone: "13800000005",
        },
        {
            id: "usr_006",
            username: "chengzihe",
            password: hashedPassword,
            name: "陈主任",
            role: "district_center",
            district_id: "dst_005",
            phone: "13800000006",
        },
        {
            id: "usr_007",
            username: "mashan",
            password: hashedPassword,
            name: "孙主任",
            role: "district_center",
            district_id: "dst_006",
            phone: "13800000007",
        },
        {
            id: "usr_008",
            username: "jidong",
            password: hashedPassword,
            name: "周主任",
            role: "district_center",
            district_id: "dst_007",
            phone: "13800000008",
        },
        {
            id: "usr_009",
            username: "hulin",
            password: hashedPassword,
            name: "吴主任",
            role: "district_center",
            district_id: "dst_008",
            phone: "13800000009",
        },
        {
            id: "usr_010",
            username: "mishan",
            password: hashedPassword,
            name: "郑主任",
            role: "district_center",
            district_id: "dst_009",
            phone: "13800000010",
        },
        {
            id: "usr_011",
            username: "dept_xfj",
            password: hashedPassword,
            name: "信访局办事员",
            role: "department",
            department_id: "dept_001",
            phone: "13800000011",
        },
        {
            id: "usr_012",
            username: "dept_gaj",
            password: hashedPassword,
            name: "公安局办事员",
            role: "department",
            department_id: "dept_002",
            phone: "13800000012",
        },
        {
            id: "usr_013",
            username: "dept_mzj",
            password: hashedPassword,
            name: "民政局办事员",
            role: "department",
            department_id: "dept_003",
            phone: "13800000013",
        },
        {
            id: "usr_014",
            username: "dept_rsj",
            password: hashedPassword,
            name: "人社局办事员",
            role: "department",
            department_id: "dept_004",
            phone: "13800000014",
        },
        {
            id: "usr_015",
            username: "dept_zjj",
            password: hashedPassword,
            name: "住建局办事员",
            role: "department",
            department_id: "dept_006",
            phone: "13800000015",
        },
        {
            id: "usr_016",
            username: "dept_tj",
            password: hashedPassword,
            name: "调解员小王",
            role: "department",
            department_id: "dept_010",
            phone: "13800000016",
        },
        {
            id: "usr_101",
            username: "user1",
            password: hashedPassword,
            name: "群众张三",
            role: "citizen",
            phone: "13900000001",
        },
        {
            id: "usr_102",
            username: "user2",
            password: hashedPassword,
            name: "群众李四",
            role: "citizen",
            phone: "13900000002",
        },
        {
            id: "usr_103",
            username: "user3",
            password: hashedPassword,
            name: "群众王五",
            role: "citizen",
            phone: "13900000003",
        },
    ];
    var insertDistrict = db.prepare("INSERT INTO districts (id, name, code, description) VALUES (?, ?, ?, ?)");
    var insertDept = db.prepare("INSERT INTO departments (id, name, code, description) VALUES (?, ?, ?, ?)");
    var insertUser = db.prepare("INSERT INTO users (id, username, password, name, role, district_id, department_id, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    var tx = db.transaction(function () {
        for (var _i = 0, districts_1 = districts; _i < districts_1.length; _i++) {
            var d = districts_1[_i];
            insertDistrict.run(d.id, d.name, d.code, "".concat(d.name, "\u7EFC\u6CBB\u4E2D\u5FC3"));
        }
        for (var _a = 0, departments_1 = departments; _a < departments_1.length; _a++) {
            var d = departments_1[_a];
            insertDept.run(d.id, d.name, d.code, d.name);
        }
        for (var _b = 0, users_1 = users; _b < users_1.length; _b++) {
            var u = users_1[_b];
            insertUser.run(u.id, u.username, u.password, u.name, u.role, u.district_id || null, u.department_id || null, u.phone);
        }
    });
    tx();
    seedAppeals();
}
function seedAppeals() {
    var now = new Date();
    var appeals = [
        {
            id: uuidv4(),
            title: "小区物业管理问题",
            content: "鸡冠区XX小区物业公司服务不到位，垃圾清运不及时，电梯经常故障，业主多次反映无果。",
            type: "property_management",
            source: "online",
            submitter_name: "张三",
            submitter_phone: "13900000001",
            submitter_id: "usr_101",
            status: "in_progress",
            priority: "normal",
            district_id: "dst_001",
            current_handler_id: "usr_002",
            current_department_id: "dept_006",
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, 7),
            created_at: addDays(now, -3),
        },
        {
            id: uuidv4(),
            title: "邻里噪音纠纷",
            content: "恒山区XX街道邻居夜间噪音扰民，多次沟通无效，希望能协调解决。",
            type: "neighbor_dispute",
            source: "window",
            submitter_name: "李四",
            submitter_phone: "13900000002",
            submitter_id: "usr_102",
            status: "mediating",
            priority: "low",
            district_id: "dst_002",
            current_handler_id: "usr_016",
            current_department_id: "dept_010",
            resolution_channel: "mediation",
            expected_deadline: addDays(now, 3),
            created_at: addDays(now, -1),
        },
        {
            id: uuidv4(),
            title: "拖欠农民工工资问题",
            content: "滴道区XX工程项目拖欠20余名农民工工资共计80余万元，多次讨要无果。",
            type: "labor_dispute",
            source: "online",
            submitter_name: "王五",
            submitter_phone: "13900000003",
            submitter_id: "usr_103",
            status: "pending",
            priority: "high",
            district_id: "dst_003",
            resolution_channel: null,
            expected_deadline: null,
            created_at: addDays(now, 0),
        },
        {
            id: uuidv4(),
            title: "土地权属争议",
            content: "鸡东县XX村两户村民因宅基地边界问题产生纠纷，村委会调解未果。",
            type: "land_dispute",
            source: "window",
            submitter_name: "赵六",
            submitter_phone: "13900000004",
            submitter_id: null,
            status: "escalated",
            priority: "high",
            district_id: "dst_007",
            current_handler_id: "usr_008",
            current_department_id: "dept_005",
            resolution_channel: "escalated",
            expected_deadline: addDays(now, 15),
            created_at: addDays(now, -10),
            actual_completed_at: null,
            satisfaction_score: null,
        },
        {
            id: uuidv4(),
            title: "道路损坏问题",
            content: "虎林市XX路段路面严重破损，影响居民出行，存在安全隐患。",
            type: "infrastructure",
            source: "online",
            submitter_name: "孙七",
            submitter_phone: "13900000005",
            submitter_id: null,
            status: "completed",
            priority: "normal",
            district_id: "dst_008",
            current_handler_id: null,
            current_department_id: null,
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, -2),
            actual_completed_at: addDays(now, -1),
            satisfaction_score: 5,
            satisfaction_comment: "处理及时，道路已经修好，非常满意！",
            created_at: addDays(now, -12),
        },
        {
            id: uuidv4(),
            title: "消费维权问题",
            content: "密山市XX超市购买的食品存在质量问题，与商家协商退货退款被拒。",
            type: "consumer_rights",
            source: "online",
            submitter_name: "周八",
            submitter_phone: "13900000006",
            submitter_id: null,
            status: "completed",
            priority: "normal",
            district_id: "dst_009",
            current_handler_id: null,
            current_department_id: null,
            resolution_channel: "mediation",
            expected_deadline: addDays(now, -5),
            actual_completed_at: addDays(now, -4),
            satisfaction_score: 4,
            satisfaction_comment: "问题已解决，效率还可以",
            created_at: addDays(now, -15),
        },
        {
            id: uuidv4(),
            title: "婚姻家庭纠纷",
            content: "梨树区居民因家庭琐事产生矛盾，夫妻感情不和，请求调解。",
            type: "family_dispute",
            source: "window",
            submitter_name: "吴九",
            submitter_phone: "13900000007",
            submitter_id: null,
            status: "mediating",
            priority: "low",
            district_id: "dst_004",
            current_handler_id: "usr_016",
            current_department_id: "dept_010",
            resolution_channel: "mediation",
            expected_deadline: addDays(now, 5),
            created_at: addDays(now, -2),
        },
        {
            id: uuidv4(),
            title: "医保报销问题",
            content: "城子河区居民住院费用报销遇到困难，相关材料提交后迟迟没有回音。",
            type: "social_security",
            source: "online",
            submitter_name: "郑十",
            submitter_phone: "13900000008",
            submitter_id: null,
            status: "in_progress",
            priority: "normal",
            district_id: "dst_005",
            current_handler_id: "usr_014",
            current_department_id: "dept_004",
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, 2),
            created_at: addDays(now, -5),
            satisfaction_score: 2,
            need_rework: 1,
        },
        {
            id: uuidv4(),
            title: "环境污染问题",
            content: "麻山区XX工厂夜间排放废气，影响周边居民正常生活。",
            type: "environmental",
            source: "hotline",
            submitter_name: "钱十一",
            submitter_phone: "13900000009",
            submitter_id: null,
            status: "pending",
            priority: "high",
            district_id: "dst_006",
            resolution_channel: null,
            expected_deadline: null,
            created_at: addDays(now, -0),
        },
        {
            id: uuidv4(),
            title: "教育资源问题",
            content: "鸡冠区XX学区划分不合理，孩子上学距离太远。",
            type: "education",
            source: "online",
            submitter_name: "陈十二",
            submitter_phone: "13900000010",
            submitter_id: null,
            status: "in_progress",
            priority: "normal",
            district_id: "dst_001",
            current_handler_id: "usr_002",
            current_department_id: "dept_001",
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, 10),
            created_at: addDays(now, -4),
        },
        {
            id: uuidv4(),
            title: "交通出行问题",
            content: "恒山区XX公交线路班次太少，居民出行不便。",
            type: "transportation",
            source: "online",
            submitter_name: "楚十三",
            submitter_phone: "13900000011",
            submitter_id: null,
            status: "completed",
            priority: "low",
            district_id: "dst_002",
            resolution_channel: "mediation",
            expected_deadline: addDays(now, -8),
            actual_completed_at: addDays(now, -6),
            satisfaction_score: 3,
            satisfaction_comment: "增加了两班车，勉强够用吧",
            created_at: addDays(now, -20),
        },
        {
            id: uuidv4(),
            title: "食品安全问题",
            content: "滴道区XX餐馆卫生条件差，吃了饭后拉肚子。",
            type: "food_safety",
            source: "hotline",
            submitter_name: "魏十四",
            submitter_phone: "13900000012",
            submitter_id: null,
            status: "overdue",
            priority: "high",
            district_id: "dst_003",
            current_handler_id: "usr_013",
            current_department_id: "dept_007",
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, -1),
            created_at: addDays(now, -8),
        },
        {
            id: uuidv4(),
            title: "社区养老服务需求",
            content: "梨树区老年人口多，希望社区能增加养老服务设施。",
            type: "elderly_care",
            source: "window",
            submitter_name: "蒋十五",
            submitter_phone: "13900000013",
            submitter_id: null,
            status: "pending",
            priority: "normal",
            district_id: "dst_004",
            resolution_channel: null,
            expected_deadline: null,
            created_at: addDays(now, -1),
        },
        {
            id: uuidv4(),
            title: "农民工欠薪问题（紧急）",
            content: "城子河区XX建筑工地，50多名农民工被拖欠工资近200万，临近年关，工人情绪激动。",
            type: "labor_dispute",
            source: "window",
            submitter_name: "沈十六",
            submitter_phone: "13900000014",
            submitter_id: null,
            status: "escalated",
            priority: "urgent",
            district_id: "dst_005",
            current_handler_id: "usr_001",
            current_department_id: "dept_004",
            resolution_channel: "escalated",
            expected_deadline: addDays(now, 3),
            created_at: addDays(now, -2),
        },
        {
            id: uuidv4(),
            title: "农村饮水安全问题",
            content: "鸡东县XX村自来水水质发黄，存在安全隐患。",
            type: "water_supply",
            source: "online",
            submitter_name: "韩十七",
            submitter_phone: "13900000015",
            submitter_id: null,
            status: "in_progress",
            priority: "high",
            district_id: "dst_007",
            current_handler_id: "usr_008",
            current_department_id: "dept_003",
            resolution_channel: "cross_department",
            expected_deadline: addDays(now, 5),
            created_at: addDays(now, -6),
        },
    ];
    var insertAppeal = db.prepare("\n    INSERT INTO appeals (\n      id, title, content, type, source, submitter_name, submitter_phone, submitter_id,\n      status, priority, district_id, current_handler_id, current_department_id,\n      resolution_channel, expected_deadline, actual_completed_at, satisfaction_score,\n      satisfaction_comment, need_rework, created_at\n    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
    var insertFlow = db.prepare("\n    INSERT INTO appeal_flows (id, appeal_id, action, from_status, to_status, handler_id, handler_name, handler_role, department_id, department_name, comment)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
    var tx = db.transaction(function () {
        var _a, _b;
        for (var _i = 0, appeals_1 = appeals; _i < appeals_1.length; _i++) {
            var a = appeals_1[_i];
            insertAppeal.run(a.id, a.title, a.content, a.type, a.source, a.submitter_name, a.submitter_phone, a.submitter_id, a.status, a.priority, a.district_id, a.current_handler_id, a.current_department_id, a.resolution_channel, (_a = a.expected_deadline) === null || _a === void 0 ? void 0 : _a.toISOString(), (_b = a.actual_completed_at) === null || _b === void 0 ? void 0 : _b.toISOString(), a.satisfaction_score, a.satisfaction_comment, a.need_rework || 0, a.created_at.toISOString());
            insertFlow.run(uuidv4(), a.id, "create", null, "pending", a.submitter_id || "usr_002", a.submitter_name || "窗口工作人员", "citizen", null, null, "诉求已提交");
            if (a.status === "in_progress" || a.status === "mediating") {
                insertFlow.run(uuidv4(), a.id, "assign", "pending", a.status, a.current_handler_id, getHandlerName(a.current_handler_id), getHandlerRole(a.current_handler_id), a.current_department_id, getDeptName(a.current_department_id), "已分配到相关部门处理");
            }
            if (a.status === "completed") {
                insertFlow.run(uuidv4(), a.id, "assign", "pending", "in_progress", a.current_handler_id || "usr_002", getHandlerName(a.current_handler_id) || "李主任", getHandlerRole(a.current_handler_id) || "district_center", a.current_department_id || "dept_006", getDeptName(a.current_department_id) || "住建局", "已分配到相关部门处理");
                insertFlow.run(uuidv4(), a.id, "complete", "in_progress", "completed", a.current_handler_id || "usr_002", getHandlerName(a.current_handler_id) || "李主任", getHandlerRole(a.current_handler_id) || "district_center", a.current_department_id || "dept_006", getDeptName(a.current_department_id) || "住建局", "事项已办结");
                if (a.satisfaction_score) {
                    insertFlow.run(uuidv4(), a.id, "rate", "completed", "completed", a.submitter_id || "usr_101", a.submitter_name || "群众", "citizen", null, null, "\u6EE1\u610F\u5EA6\u8BC4\u4EF7\uFF1A".concat(a.satisfaction_score, "\u5206 - ").concat(a.satisfaction_comment || ""));
                }
            }
            if (a.status === "escalated") {
                insertFlow.run(uuidv4(), a.id, "assign", "pending", "in_progress", "usr_008", "周主任", "district_center", "dept_005", "自然资源局", "已分配区县处理");
                insertFlow.run(uuidv4(), a.id, "escalate", "in_progress", "escalated", "usr_001", "张市长", "city_admin", null, null, "案情复杂，已上报市级督办");
            }
            if (a.status === "overdue") {
                insertFlow.run(uuidv4(), a.id, "assign", "pending", "in_progress", a.current_handler_id, getHandlerName(a.current_handler_id), getHandlerRole(a.current_handler_id), a.current_department_id, getDeptName(a.current_department_id), "已分配到相关部门处理");
                insertFlow.run(uuidv4(), a.id, "warn_overdue", "in_progress", "overdue", "sys", "系统", "system", null, null, "⚠️ 办理已超时，请注意！");
            }
        }
    });
    tx();
}
function addDays(date, days) {
    var result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}
function getHandlerName(id) {
    var names = {
        usr_001: "张市长",
        usr_002: "李主任",
        usr_003: "王主任",
        usr_004: "赵主任",
        usr_008: "周主任",
        usr_013: "民政局办事员",
        usr_014: "人社局办事员",
        usr_016: "调解员小王",
    };
    return id ? names[id] || null : null;
}
function getHandlerRole(id) {
    if (!id)
        return null;
    if (id === "usr_001")
        return "city_admin";
    if (["usr_002", "usr_003", "usr_004", "usr_008"].includes(id))
        return "district_center";
    return "department";
}
function getDeptName(id) {
    var names = {
        dept_001: "信访局",
        dept_004: "人社局",
        dept_005: "自然资源局",
        dept_006: "住建局",
        dept_007: "市场监管局",
        dept_010: "人民调解委员会",
    };
    return id ? names[id] || null : null;
}
