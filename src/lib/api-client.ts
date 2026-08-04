import axios, { AxiosInstance, AxiosError, AxiosHeaders } from 'axios';
import { useAuthStore } from '@/store';
import type { UserRole } from '@/types';

interface AuthPayload {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
  };
}

interface CreateRecordPayload {
  [key: string]: unknown;
}

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || '',
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.instance.interceptors.request.use((config) => {
      const token = useAuthStore.getState().token;
      if (token) {
        const headers = config.headers instanceof AxiosHeaders ? config.headers : new AxiosHeaders(config.headers);
        headers.set('Authorization', `Bearer ${token}`);
        config.headers = headers;
      }
      return config;
    });

    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          window.location.href = '/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<AuthPayload> {
    const response = await this.instance.post('/api/auth/login', { email, password });
    return response.data;
  }

  async register(data: CreateRecordPayload): Promise<AuthPayload> {
    const response = await this.instance.post('/api/auth/register', data);
    return response.data;
  }

  async logout() {
    return this.instance.post('/api/auth/logout');
  }

  async getCurrentUser() {
    const response = await this.instance.get('/api/auth/me');
    return response.data;
  }

  async getReports() {
    const response = await this.instance.get('/api/reports');
    return response.data;
  }

  // Students
  async getStudents(classId?: string) {
    const params = classId ? { classId } : {};
    const response = await this.instance.get('/api/students', { params });
    return response.data;
  }

  async getStudent(id: string) {
    const response = await this.instance.get(`/api/students/${id}`);
    return response.data;
  }

  async createStudent(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/students', data);
    return response.data;
  }

  async updateStudent(id: string, data: CreateRecordPayload) {
    const response = await this.instance.put(`/api/students/${id}`, data);
    return response.data;
  }

  async deleteStudent(id: string) {
    const response = await this.instance.delete(`/api/students/${id}`);
    return response.data;
  }

  // Teachers
  async getTeachers() {
    const response = await this.instance.get('/api/teachers');
    return response.data;
  }

  async getTeacher(id: string) {
    const response = await this.instance.get(`/api/teachers/${id}`);
    return response.data;
  }

  async createTeacher(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/teachers', data);
    return response.data;
  }

  async updateTeacher(id: string, data: CreateRecordPayload) {
    const response = await this.instance.put(`/api/teachers/${id}`, data);
    return response.data;
  }

  async deleteTeacher(id: string) {
    const response = await this.instance.delete(`/api/teachers/${id}`);
    return response.data;
  }

  // Classes
  async getClasses() {
    const response = await this.instance.get('/api/classes');
    return response.data;
  }

  async getClass(id: string) {
    const response = await this.instance.get(`/api/classes/${id}`);
    return response.data;
  }

  async createClass(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/classes', data);
    return response.data;
  }

  async updateClass(id: string, data: CreateRecordPayload) {
    const response = await this.instance.put(`/api/classes/${id}`, data);
    return response.data;
  }

  async deleteClass(id: string) {
    const response = await this.instance.delete(`/api/classes/${id}`);
    return response.data;
  }

  // Attendance
  async getAttendance(date?: string) {
    const params = date ? { date } : {};
    const response = await this.instance.get('/api/attendance', { params });
    return response.data;
  }

  // Exams
  async getExams(classId?: string) {
    const params = classId ? { classId } : {};
    const response = await this.instance.get('/api/exams', { params });
    return response.data;
  }

  async createExam(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/exams', data);
    return response.data;
  }

  async getSubjects() {
    const response = await this.instance.get('/api/subjects');
    return response.data;
  }

  // Assignments
  async getAssignments() {
    const response = await this.instance.get('/api/assignments');
    return response.data;
  }

  async createAssignment(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/assignments', data);
    return response.data;
  }

  // Notices
  async getNotices() {
    const response = await this.instance.get('/api/notices');
    return response.data;
  }

  async createNotice(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/notices', data);
    return response.data;
  }

  // Fees
  async getFees(studentId?: string, status?: string) {
    const params = { ...(studentId ? { studentId } : {}), ...(status ? { status } : {}) };
    const response = await this.instance.get('/api/fees', { params });
    return response.data;
  }

  async createFee(data: CreateRecordPayload) {
    const response = await this.instance.post('/api/fees', data);
    return response.data;
  }
}

export const apiClient = new ApiClient();
