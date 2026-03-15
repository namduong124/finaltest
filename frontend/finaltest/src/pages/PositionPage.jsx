import React, { useEffect, useState } from 'react';
import { Table, Button, Tag, Space, notification } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { positionApi } from '../api/positionApi';
import PositionDrawer from '../components/PositionDrawer';

const PositionPage = () => {
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);


    const fetchPositions = async () => {
        setLoading(true);
        try {
            const res = await positionApi.getPositions();
            setPositions(res.data);
        } catch (error) {
            notification.error({
                message: 'Lỗi',
                description: 'Không thể tải danh sách vị trí công tác'
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPositions();
    }, []);


    const handleSavePosition = async (values) => {
        try {
            await positionApi.createPosition(values);
            notification.success({ message: 'Thành công', description: 'Đã tạo vị trí công tác mới' });
            setDrawerVisible(false);
            fetchPositions();
        } catch (error) {
            notification.error({
                message: 'Lỗi tạo mới',
                description: error.response?.data?.message || 'Có lỗi xảy ra'
            });
        }
    };


    const columns = [
        {
            title: 'STT',
            key: 'stt',
            render: (text, record, index) => index + 1,
            width: 70,
        },
        {
            title: 'Mã',
            dataIndex: 'code',
            key: 'code',
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (isActive) => (
                <Tag color={isActive ? 'green' : 'red'}>
                    {isActive ? 'Hoạt động' : 'Ngừng'}
                </Tag>
            ),
        },
        {
            title: 'Mô tả',
            dataIndex: 'des',
            key: 'des',
        },
        {
            title: 'Hành động',
            key: 'action',
            render: () => (
                <Button type="text" icon={<PlusOutlined style={{ transform: 'rotate(45deg)' }} />} />
            ),
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
            <Space style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
                <h2 style={{ margin: 0 }}>Vị trí công tác</h2>
                <Space>
                    <Button icon={<PlusOutlined />} onClick={() => setDrawerVisible(true)} type="primary">
                        Tạo
                    </Button>
                    <Button icon={<ReloadOutlined />} onClick={fetchPositions}>Làm mới</Button>
                </Space>
            </Space>

            <Table
                columns={columns}
                dataSource={positions}
                rowKey="_id"
                loading={loading}
                pagination={{ pageSize: 10 }}
            />

            <PositionDrawer
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                onSave={handleSavePosition}
            />
        </div>
    );
};

export default PositionPage;