import React from 'react';
import { Drawer, Form, Input, Button, Radio, Space } from 'antd';

const PositionDrawer = ({ visible, onClose, onSave }) => {
  const [form] = Form.useForm();

  return (
    <Drawer
      title="Vị trí công tác"
      width={400}
      onClose={onClose}
      open={visible}
      extra={
        <Space>
          <Button onClick={() => form.submit()} type="primary">Lưu</Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical" onFinish={onSave} initialValues={{ isActive: true }}>
        <Form.Item name="code" label="Mã" rules={[{ required: true }]}>
          <Input placeholder="Nhập mã vị trí (duy nhất)" />
        </Form.Item>
        <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
          <Input placeholder="Nhập tên vị trí" />
        </Form.Item>
        <Form.Item name="des" label="Mô tả">
          <Input.TextArea rows={4} placeholder="Nhập mô tả" />
        </Form.Item>
        <Form.Item name="isActive" label="Trạng thái">
          <Radio.Group>
            <Radio.Button value={true}>Hoạt động</Radio.Button>
            <Radio.Button value={false}>Ngừng</Radio.Button>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default PositionDrawer;