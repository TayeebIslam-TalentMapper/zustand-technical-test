import { useQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';
import { Card, Typography, Tag, Space, Spin } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import axios from 'axios';

const { Title, Text } = Typography;

export default function EmployeeDetail() {
  const { employeeId } = useParams();
  const { data: employee, isLoading, isError } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: async () => {
      const response = await axios.get(`http://localhost:8001/employees/${employeeId}`);
      return response.data;
    },
    enabled: !!employeeId,
  });

  if (isLoading) return <Spin size="large" />;
  if (isError || !employee) return <div>Employee not found.</div>;

  return (
    <Card style={{ maxWidth: 500, margin: '32px auto' }}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Title level={3}><UserOutlined /> {employee.name}</Title>
        <Text type="secondary">{employee.role}</Text>
        <div>
          <Text strong>Skills:</Text>
          <div style={{ marginTop: 8 }}>
            {employee.skills.map(skill => (
              <Tag color="green" key={skill}>{skill}</Tag>
            ))}
          </div>
        </div>
      </Space>
    </Card>
  );
}
