import { useQueryClient } from '@tanstack/react-query'
import { Card, Typography, Button, Space } from 'antd'

const { Title, Text } = Typography

function EmployeeCacheTest() {
  const queryClient = useQueryClient()
  const employees = queryClient.getQueryData(['employees']) || []

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 32 }}>
      <Title level={2}>Employee Cache Test</Title>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Button onClick={() => queryClient.invalidateQueries(['employees'])}>
          Invalidate Employees Cache
        </Button>
        <Card>
          <Text strong>Cached Employees:</Text>
          <ul>
            {employees.length === 0 ? (
              <li>No employees cached yet.</li>
            ) : (
              employees.map(emp => (
                <li key={emp.id}>{emp.name} ({emp.role})</li>
              ))
            )}
          </ul>
        </Card>
      </Space>
    </div>
  )
}

export default EmployeeCacheTest
