
import React from 'react';
import { 
  Play, 
  Search, 
  FileText, 
  Settings, 
  Layers, 
  Code, 
  CheckCircle, 
  ExternalLink 
} from 'lucide-react';
import { WorkflowStep } from './types';

export const WORKFLOW_DATA: WorkflowStep[] = [
  {
    id: '1',
    phase: 'Initialization',
    title: 'Khởi động',
    description: 'Nhận yêu cầu và xác định phạm vi dự án.',
    color: 'blue',
    icon: 'Play',
    details: [
      'Nhận yêu cầu từ người dùng',
      'Xác định loại ứng dụng/tính năng cần tạo',
      'Yêu cầu thư mục chứa thư viện utils',
      'Xác định ngôn ngữ / framework',
      'Ràng buộc kỹ thuật (nếu có)'
    ]
  },
  {
    id: '2',
    phase: 'Library Scanning',
    title: 'Quét thư viện',
    description: 'Phân tích toàn bộ hệ thống hàm có sẵn.',
    color: 'emerald',
    icon: 'Search',
    details: [
      'Đọc tất cả file utils nội bộ',
      'Trích xuất hàm, class, constant',
      'Phân tích Input / Output / Pure functions',
      'Xác định Dependencies giữa các utils',
      'Lập chỉ mục (Indexing) theo chủ đề'
    ]
  },
  {
    id: '3',
    phase: 'Requirement Analysis',
    title: 'Hiểu yêu cầu',
    description: 'Mổ xẻ logic cần thực hiện của người dùng.',
    color: 'yellow',
    icon: 'FileText',
    details: [
      'Mục tiêu tính năng cụ thể',
      'Xác định luồng xử lý chính',
      'Tìm các phần có thể tái sử dụng',
      'Xác định các phần cần viết mới',
      'Bản mô tả logic xử lý chi tiết'
    ]
  },
  {
    id: '4',
    phase: 'Reuse Planning',
    title: 'Lập kế hoạch tái sử dụng',
    description: 'Chọn lọc các module phù hợp nhất.',
    color: 'orange',
    icon: 'Settings',
    details: [
      'Chọn utils phù hợp trực tiếp',
      'Tìm các hàm cần sửa nhẹ hoặc kết hợp',
      'Xác định glue code (mã kết nối)',
      'Adapter / Wrapper planning',
      'Lập danh sách tái sử dụng chính thức'
    ]
  },
  {
    id: '5',
    phase: 'Architecture',
    title: 'Thiết kế kiến trúc',
    description: 'Xây dựng khung xương cho mã nguồn.',
    color: 'rose',
    icon: 'Layers',
    details: [
      'Sơ đồ file tree dự kiến',
      'Module / API structure',
      'Data flow & Dependency graph',
      'Quy chuẩn đặt tên đồng nhất'
    ]
  },
  {
    id: '6',
    phase: 'Code Generation',
    title: 'Sinh code',
    description: 'Triển khai mã nguồn thực tế.',
    color: 'purple',
    icon: 'Code',
    details: [
      'Import đúng từ thư viện utils',
      'Không viết lại code có sẵn',
      'Viết code mới theo style gốc',
      'Tạo file hoàn chỉnh (Backend/Frontend)'
    ]
  },
  {
    id: '7',
    phase: 'Validation',
    title: 'Kiểm tra logic',
    description: 'Tự đánh giá và fix lỗi tiềm ẩn.',
    color: 'brown',
    icon: 'CheckCircle',
    details: [
      'Kiểm tra Flow xử lý logic',
      'Đảm bảo không thiếu import',
      'Kiểm tra conflict tên biến/hàm',
      'Tương thích 100% với utils gốc'
    ]
  },
  {
    id: '8',
    phase: 'Output',
    title: 'Xuất kết quả',
    description: 'Bàn giao sản phẩm cuối cùng.',
    color: 'slate',
    icon: 'ExternalLink',
    details: [
      'Danh sách utils được tái sử dụng',
      'Sơ đồ file tree hoàn chỉnh',
      'Code full từng file',
      'Hướng dẫn chạy & Gợi ý mở rộng'
    ]
  }
];

export const getIcon = (iconName: string, className?: string) => {
  switch (iconName) {
    case 'Play': return <Play className={className} />;
    case 'Search': return <Search className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Settings': return <Settings className={className} />;
    case 'Layers': return <Layers className={className} />;
    case 'Code': return <Code className={className} />;
    case 'CheckCircle': return <CheckCircle className={className} />;
    case 'ExternalLink': return <ExternalLink className={className} />;
    default: return null;
  }
};
