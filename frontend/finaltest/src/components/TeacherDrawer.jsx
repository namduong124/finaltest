import React from 'react';
import { Drawer, Form, Button, Input, Select, DatePicker, Space, Divider, Table } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const TeacherDrawer = ({ visible, onClose, positions, onSave }) => {
  const [form] = Form.useForm();

  return (
    <Drawer
      title="Tạo thông tin giáo viên mới"
      width={720}
      onClose={onClose}
      open={visible}
      extra={
        <Space>
          <Button onClick={onClose}>Hủy</Button>
          <Button onClick={() => form.submit()} type="primary">Lưu</Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical" onFinish={onSave}>
        <Divider orientation="left">Thông tin cá nhân</Divider>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Form.Item name="name" label="Họ và tên" rules={[{ required: true }]}>
            <Input placeholder="VD: Nguyễn Văn A" />
          </Form.Item>
          <Form.Item name="dob" label="Ngày sinh">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="phoneNumber" label="Số điện thoại">
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="example@school.edu.vn" />
          </Form.Item>
        </div>

        <Divider orientation="left">Thông tin công tác</Divider>
        <Form.Item name="teacherPositionsId" label="Vị trí công tác" rules={[{ required: true }]}>
          <Select mode="multiple" placeholder="Chọn các vị trí công tác">
            {positions.map(p => (
              <Select.Option key={p._id} value={p._id}>{p.name}</Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Divider orientation="left">Học vị</Divider>
        <Button type="dashed" block icon={<PlusOutlined />}>Thêm bằng cấp</Button>
      </Form>
    </Drawer>
  );
};

export default TeacherDrawer;