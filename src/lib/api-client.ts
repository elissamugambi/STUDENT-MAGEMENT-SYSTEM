import axios, { AxiosInstance, AxiosError } from 'axios';

class ApiClient {
  private instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.instance.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Handle unauthorized
          localStorage.removeItem('authToken');
          window.location.href = '/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const response = await this.instance.post('/api/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('authToken', response.data.token);
    }
    return response.data;
  }

  async register(data: any) {
    const response = await this.instance.post('/api/auth/register', data);
    return response.data;
  }

  async logout() {
    localStorage.removeItem('authToken');
    return this.instance.post('/api/auth/logout');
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

  async createStudent(data: any) {
    const response = await this.instance.post('/api/students', data);
    return response.data;
  }

  async updateStudent(id: string, data: any) {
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

  async createTeacher(data: any) {
    const response = await this.instance.post('/api/teachers', data);
    return response.data;
  }

  async updateTeacher(id: string, data: any) {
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

  async createClass(data: any) {
    const response = await this.instance.post('/api/classes', data);
    return response.data;
  }

  async updateClass(id: string, data: any) {
    const response = await this.instance.put(`/api/classes/${id}`, data);
    return response.data;
  }

  async deleteClass(id: string) {
    const response = await this.instance.delete(`/api/classes/${id}`);
    return response.data;
  }
}

export const apiClient = new ApiClient();
