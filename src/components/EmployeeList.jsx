import { Card, List, Avatar, Tag, Typography, Space, Spin } from 'antd'
import { UserOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import axios from 'axios'

const { Title, Text } = Typography

function EmployeeList() {
  const router = useRouter();
  const { data: employees = [], isLoading, isError } = useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const response = await axios.get('http://localhost:8001/employees')
      return response.data
    },
  })

  const renderSkills = skills => (
    skills.map(skill => (
      <Tag color="green" key={skill}>
        {skill}
      </Tag>
    ))
  )

  if (isLoading) {
    return <Spin size="large" />
  }

  if (isError) {
    return <div>Error loading employees.</div>
  }

  return (
    <div>
      <Title level={2}>Team Members</Title>
      <Space orientation="vertical" style={{ width: '100%' }} size="large">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 16,
        }}>
          {employees.map(employee => (
            <Card
              key={employee.id}
              title={
                <Space>
                  <Avatar icon={<UserOutlined />} />
                  <Text strong>{employee.name}</Text>
                </Space>
              }
              style={{ marginBottom: 16, cursor: 'pointer' }}
              onClick={() => router.navigate({ to: `/employee/${employee.id}` })}
            >
              <Space orientation="vertical" style={{ width: '100%' }}>
                <Text type="secondary">{employee.role}</Text>
                <div>
                  <Text strong>Skills:</Text>
                  <div style={{ marginTop: 8 }}>{renderSkills(employee.skills)}</div>
                </div>
              </Space>
            </Card>
          ))}
        </div>
      </Space>
    </div>
  )
}

export default EmployeeList