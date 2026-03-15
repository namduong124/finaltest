import React, { useEffect, useState } from 'react';
import { Table, Button, Tag, Space, notification } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { teacherApi } from '../api/teacherApi';
import { positionApi } from '../api/positionApi';
import TeacherDrawer from '../components/TeacherDrawer';

const TeacherPage = () => {
    const [teachers, setTeachers] = useState([]);
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });


    const fetchTeachers = async (page = 1, limit = 10) => {
        setLoading(true);
        try {
            const res = await teacherApi.getAllTeachers(page, limit);
            setTeachers(res.data.data);
            setPagination({
                current: res.data.page,
                pageSize: res.data.limit,
                total: res.data.total,
            });
        } catch (error) {
            notification.error({ message: 'Lỗi khi tải danh sách giáo viên' });
        } finally {
            setLoading(false);
        }
    };


    const fetchPositions = async () => {
        try {
            const res = await positionApi.getPositions();
            setPositions(res.data);
        } catch (error) {
            console.error("Lỗi lấy vị trí:", error);
        }
    };

    useEffect(() => {
        fetchTeachers();
        fetchPositions();
    }, []);


    const handleSaveTeacher = async (values) => {
        try {
            await teacherApi.createTeacher(values);
            notification.success({ message: 'Thêm giáo viên thành công!' });
            setDrawerVisible(false);
            fetchTeachers();
        } catch (error) {
            notification.error({ message: error.response?.data?.message || 'Lỗi khi tạo giáo viên' });
        }
    };


    const columns = [
        { title: 'Mã', dataIndex: 'code', key: 'code' },
        {
            title: 'Giáo viên',
            key: 'name',
            render: (record) => (
                <div>
                    <div style={{ fontWeight: 'bold' }}>{record.userId?.name}</div>
                    <div style={{ fontSize: '12px', color: '#888' }}>{record.userId?.email}</div>
                    <div style={{ fontSize: '12px', color: '#888' }}>{record.userId?.phoneNumber}</div>
                </div>
            )
        },
        {
            title: 'Trình độ (cao nhất)',
            key: 'degree',
            render: (record) => record.degrees?.[0] ? `Bậc: ${record.degrees[0].type}` : 'N/A'
        },
        {
            title: 'TT Công tác',
            key: 'position',
            render: (record) => record.teacherPositionsId?.map(p => p.name).join(', ') || 'N/A'
        },
        {
            title: 'Trạng thái',
            dataIndex: 'isActive',
            render: (isActive) => (
                <Tag color={isActive ? 'green' : 'red'}>
                    {isActive ? 'Đang công tác' : 'Ngừng công tác'}
                </Tag>
            )
        },
        {
            title: 'Hành động',
            key: 'action',
            render: () => <Button type="link">Chi tiết</Button>
        }
    ];

    return (
        <div style={{ padding: '24px' }}>
            <Space style={{ marginBottom: 16, justifyContent: 'space-between', width: '100%' }}>
                <h2 style={{ margin: 0 }}>Danh sách Giáo viên</h2>
                <Space>
                    <Button icon={<ReloadOutlined />} onClick={() => fetchTeachers()}>Tải lại</Button>
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerVisible(true)}>
                        Tạo mới
                    </Button>
                </Space>
            </Space>

            <Table
                columns={columns}
                dataSource={teachers}
                rowKey="_id"
                loading={loading}
                pagination={{
                    ...pagination,
                    onChange: (page, pageSize) => fetchTeachers(page, pageSize),
                    showSizeChanger: true
                }}
            />

            <TeacherDrawer
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                positions={positions}
                onSave={handleSaveTeacher}
            />
        </div>
    );
};

export default TeacherPage;