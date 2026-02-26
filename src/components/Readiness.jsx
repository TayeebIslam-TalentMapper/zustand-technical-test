import { useState, useEffect, useRef } from 'react'
import {
  Card,
  Select,
  Typography,
  Space,
  Spin,
  Progress,
  Row,
  Col,
  Tag,
  Divider,
  List,
  Badge,
} from 'antd'
import {
  UserOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons'
import axios from 'axios'
import { colors } from '../config'

const { Title, Text } = Typography
const { Option } = Select

function Readiness() {
  const [employees, setEmployees] = useState([])
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [readinessData, setReadinessData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [employeesLoading, setEmployeesLoading] = useState(true)
  const abortControllerRef = useRef(null)

  useEffect(() => {
    // Fetch employees for the dropdown
    const abortController = new AbortController()

    axios
      .get('http://localhost:8001/employees', {
        signal: abortController.signal,
      })
      .then(response => {
        if (!abortController.signal.aborted) {
          setEmployees(response.data)
          setEmployeesLoading(false)
        }
      })
      .catch(error => {
        if (
          error.name !== 'CanceledError' &&
          error.name !== 'AbortError' &&
          error.code !== 'ERR_CANCELED'
        ) {
          // eslint-disable-next-line no-console
          console.error('Error fetching employees:', error)
        }
        if (!abortController.signal.aborted) {
          setEmployeesLoading(false)
        }
      })

    return () => {
      abortController.abort()
    }
  }, [])

  const handleEmployeeSelect = employeeId => {
    setSelectedEmployee(employeeId)
    setLoading(true)

    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Create new AbortController for this request
    const abortController = new AbortController()
    abortControllerRef.current = abortController

    // Fetch readiness data for selected employee
    axios
      .get(`http://localhost:8001/readiness?employeeId=${employeeId}`, {
        signal: abortController.signal,
      })
      .then(response => {
        if (!abortController.signal.aborted) {
          setReadinessData(response.data[0])
          setLoading(false)
        }
      })
      .catch(error => {
        if (
          error.name !== 'CanceledError' &&
          error.name !== 'AbortError' &&
          error.code !== 'ERR_CANCELED'
        ) {
          // eslint-disable-next-line no-console
          console.error('Error fetching readiness:', error)
        }
        if (!abortController.signal.aborted) {
          setLoading(false)
        }
      })
  }

  const getMatchColor = percentage => {
    if (percentage >= 80) return '#52c41a' // green
    if (percentage >= 60) return '#faad14' // orange
    return '#ff4d4f' // red
  }

  const getMatchStatus = percentage => {
    if (percentage >= 80) return 'success'
    if (percentage >= 60) return 'active'
    return 'exception'
  }

  const renderExpertiseLevel = level => {
    return (
      <Space>
        <Progress
          percent={(level / 5) * 100}
          size="small"
          strokeColor={{
            '0%': '#ff4d4f',
            '50%': '#faad14',
            '100%': '#52c41a',
          }}
          style={{ minWidth: 60 }}
        />
        <Text type="secondary" style={{ fontSize: '12px', minWidth: 70 }}>
          {level}/5 {' '}
          {level === 0
            ? 'None'
            : level === 1
              ? 'Beginner'
              : level === 2
                ? 'Basic'
                : level === 3
                  ? 'Intermediate'
                  : level === 4
                    ? 'Advanced'
                    : 'Expert'}
        </Text>
      </Space>
    )
  }

  const getImportanceColor = importance => {
    // Map kebab-case to camelCase for config colors
    const colorMap = {
      critical: colors.critical,
      important: colors.important,
      'nice-to-have': colors.niceToHave,
    }
    return colorMap[importance] || '#d9d9d9'
  }

  const getImportanceIcon = importance => {
    switch (importance) {
      case 'critical':
        return <CloseCircleOutlined style={{ color: colors.critical }} />
      case 'important':
        return <ExclamationCircleOutlined style={{ color: colors.important }} />
      case 'nice-to-have':
        return <CheckCircleOutlined style={{ color: colors.niceToHave }} />
      default:
        return null
    }
  }

  const groupSkillGapsByImportance = skillGaps => {
    const grouped = {
      critical: [],
      important: [],
      'nice-to-have': [],
    }

    skillGaps.forEach(gap => {
      if (grouped[gap.importance]) {
        grouped[gap.importance].push(gap)
      }
    })

    return grouped
  }

  return (
    <div>
      <Title level={2}>Role Readiness Dashboard</Title>
      <Space orientation="vertical" style={{ width: '100%' }} size="large">
        <Card>
          <Space orientation="vertical" style={{ width: '100%' }}>
            <Text strong>Select an Employee:</Text>
            <Select
              style={{ width: '100%' }}
              placeholder="Choose an employee to view their role readiness"
              onChange={handleEmployeeSelect}
              value={selectedEmployee}
              loading={employeesLoading}
            >
              {employees.map(emp => (
                <Option key={emp.id} value={emp.id}>
                  {emp.name} - {emp.role}
                </Option>
              ))}
            </Select>
          </Space>
        </Card>

        {!selectedEmployee && !loading && (
          <Card>
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <UserOutlined style={{ fontSize: '48px', color: '#d9d9d9', marginBottom: 16 }} />
              <Text type="secondary" style={{ fontSize: '16px', display: 'block' }}>
                Select an employee from the dropdown above to view their role readiness analysis
              </Text>
            </div>
          </Card>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spin size="large" />
          </div>
        )}

        {readinessData && !loading && (
          <Space orientation="vertical" style={{ width: '100%' }} size="large">
            {/* Header Card with Visual Match */}
            <Card>
              <Row gutter={24} align="middle">
                <Col xs={24} sm={24} md={8} style={{ textAlign: 'center', marginBottom: 16 }}>
                  <Progress
                    type="circle"
                    percent={readinessData.matchPercentage}
                    status={getMatchStatus(readinessData.matchPercentage)}
                    strokeColor={getMatchColor(readinessData.matchPercentage)}
                    format={percent => `${percent}%`}
                    size={150}
                  />
                  <div style={{ marginTop: 16 }}>
                    <Text strong style={{ fontSize: '16px' }}>
                      Readiness Score
                    </Text>
                  </div>
                </Col>
                <Col xs={24} sm={24} md={16}>
                  <Space orientation="vertical" size="small">
                    <Title level={4} style={{ margin: 0 }}>
                      <UserOutlined /> {readinessData.employeeName}
                    </Title>
                    <Text type="secondary">
                      <Text strong>Current Role:</Text> {readinessData.currentRole}
                    </Text>
                    <Text type="secondary">
                      <Text strong>Target Role:</Text> {readinessData.targetRole}
                    </Text>
                  </Space>
                </Col>
              </Row>
            </Card>

            {/* Current Skills with Expertise Levels */}
            <Card title="Current Skills & Expertise Levels">
              <List
                grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3 }}
                dataSource={readinessData.currentSkills}
                renderItem={skill => (
                  <List.Item>
                    <Card size="small">
                      <Space orientation="vertical" size="small" style={{ width: '100%' }}>
                        <Text strong>{skill.name}</Text>
                        {renderExpertiseLevel(skill.level)}
                      </Space>
                    </Card>
                  </List.Item>
                )}
              />
            </Card>

            {/* Skill Gaps by Importance */}
            <Card title="Skill Gaps - Training Recommendations">
              {(() => {
                const groupedGaps = groupSkillGapsByImportance(readinessData.skillGaps)
                const importanceOrder = ['critical', 'important', 'nice-to-have']

                return importanceOrder.map(importance => {
                  const gaps = groupedGaps[importance]
                  if (!gaps || gaps.length === 0) return null

                  return (
                    <div key={importance} style={{ marginBottom: 24 }}>
                      <Divider titlePlacement="left">
                        <Space>
                          {getImportanceIcon(importance)}
                          <Text strong style={{ textTransform: 'capitalize' }}>
                            {importance.replace('-', ' ')} Skills
                          </Text>
                          <Badge
                            count={gaps.length}
                            style={{ backgroundColor: getImportanceColor(importance) }}
                          />
                        </Space>
                      </Divider>
                      <List
                        grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3 }}
                        dataSource={gaps}
                        renderItem={gap => (
                          <List.Item>
                            <Card
                              size="small"
                              style={{
                                borderLeft: `4px solid ${getImportanceColor(importance)}`,
                              }}
                            >
                              <Space orientation="vertical" size="small" style={{ width: '100%' }}>
                                <div>
                                  <Text strong>{gap.name}</Text>
                                  <Tag
                                    color={getImportanceColor(importance)}
                                    style={{ marginLeft: 8 }}
                                  >
                                    {importance.replace('-', ' ')}
                                  </Tag>
                                </div>
                                <div>
                                  <Text type="secondary" style={{ fontSize: '12px' }}>
                                    Current:
                                  </Text>
                                  {renderExpertiseLevel(gap.currentLevel)}
                                </div>
                                <div>
                                  <Text type="secondary" style={{ fontSize: '12px' }}>
                                    Required:
                                  </Text>
                                  {renderExpertiseLevel(gap.requiredLevel)}
                                </div>
                                <div style={{ marginTop: 8 }}>
                                  <Text type="secondary" style={{ fontSize: '12px' }}>
                                    Gap:{' '}
                                    <Text strong>
                                      {gap.requiredLevel - gap.currentLevel} levels
                                    </Text>
                                  </Text>
                                </div>
                              </Space>
                            </Card>
                          </List.Item>
                        )}
                      />
                    </div>
                  )
                })
              })()}
            </Card>
          </Space>
        )}
      </Space>
    </div>
  )
}

export default Readiness
