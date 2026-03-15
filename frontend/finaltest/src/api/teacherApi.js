import axiosInstance from './axiosInstance';

export const teacherApi = {
    getAllTeachers: (page, limit) => {
        return axiosInstance.get(`/teachers?page=${page}&limit=${limit}`);
    },
    createTeacher: (data) => {
        return axiosInstance.post('/teachers', data);
    }
};