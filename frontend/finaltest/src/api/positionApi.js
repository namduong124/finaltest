import axiosInstance from './axiosInstance';

export const positionApi = {
    getPositions: () => {
        return axiosInstance.get('/teacher-positions');
    },

    createPosition: (data) => {
        return axiosInstance.post('/teacher-positions', data);
    }
};