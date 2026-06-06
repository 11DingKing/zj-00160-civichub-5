export const APPEAL_TYPES = [
  { value: 'property_management', label: '物业管理' },
  { value: 'neighbor_dispute', label: '邻里纠纷' },
  { value: 'labor_dispute', label: '劳资纠纷' },
  { value: 'land_dispute', label: '土地权属' },
  { value: 'infrastructure', label: '基础设施' },
  { value: 'consumer_rights', label: '消费维权' },
  { value: 'family_dispute', label: '婚姻家庭' },
  { value: 'social_security', label: '社会保障' },
  { value: 'environmental', label: '环境保护' },
  { value: 'education', label: '教育资源' },
  { value: 'transportation', label: '交通出行' },
  { value: 'food_safety', label: '食品安全' },
  { value: 'elderly_care', label: '养老服务' },
  { value: 'water_supply', label: '供水安全' },
  { value: 'other', label: '其他' },
]

export const APPEAL_STATUSES = [
  { value: 'pending', label: '待分配', color: 'default' },
  { value: 'mediating', label: '调解中', color: 'processing' },
  { value: 'in_progress', label: '办理中', color: 'processing' },
  { value: 'escalated', label: '上级督办', color: 'warning' },
  { value: 'overdue', label: '已超时', color: 'error' },
  { value: 'completed', label: '已办结', color: 'success' },
]

export const SOURCES = [
  { value: 'online', label: '线上提交' },
  { value: 'window', label: '窗口代录' },
  { value: 'hotline', label: '热线电话' },
]

export const PRIORITIES = [
  { value: 'low', label: '低', color: 'default' },
  { value: 'normal', label: '正常', color: 'blue' },
  { value: 'high', label: '高', color: 'orange' },
  { value: 'urgent', label: '紧急', color: 'red' },
]

export const RESOLUTION_CHANNELS = [
  { value: 'mediation', label: '就地调解', days: 3 },
  { value: 'cross_department', label: '跨部门协同', days: 7 },
  { value: 'escalated', label: '上报督办', days: 15 },
]

export const ROLES = [
  { value: 'city_admin', label: '市级管理者', icon: '👑' },
  { value: 'district_center', label: '区县中心', icon: '🏛️' },
  { value: 'department', label: '进驻部门', icon: '🏢' },
  { value: 'citizen', label: '人民群众', icon: '👤' },
]

export const FLOW_ACTIONS = {
  create: { label: '诉求提交', color: 'blue' },
  assign: { label: '分配处理', color: 'blue' },
  progress: { label: '更新进展', color: 'processing' },
  coordinate: { label: '跨部门协同', color: 'purple' },
  escalate: { label: '上报督办', color: 'warning' },
  complete: { label: '事项办结', color: 'success' },
  rate: { label: '满意度评价', color: 'cyan' },
  rework: { label: '回流整改', color: 'warning' },
  warn_overdue: { label: '超时预警', color: 'error' },
}

export const getTypeLabel = (value) => APPEAL_TYPES.find(t => t.value === value)?.label || value
export const getStatusLabel = (value) => APPEAL_STATUSES.find(s => s.value === value)?.label || value
export const getStatusColor = (value) => APPEAL_STATUSES.find(s => s.value === value)?.color || 'default'
export const getSourceLabel = (value) => SOURCES.find(s => s.value === value)?.label || value
export const getPriorityLabel = (value) => PRIORITIES.find(p => p.value === value)?.label || value
export const getPriorityColor = (value) => PRIORITIES.find(p => p.value === value)?.color || 'default'
export const getChannelLabel = (value) => RESOLUTION_CHANNELS.find(c => c.value === value)?.label || value
export const getRoleLabel = (value) => ROLES.find(r => r.value === value)?.label || value
export const getActionLabel = (value) => FLOW_ACTIONS[value]?.label || value
export const getActionColor = (value) => FLOW_ACTIONS[value]?.color || 'default'
