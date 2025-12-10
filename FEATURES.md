# AI CV Generator - Multi-Template System

## ✨ Tính năng

### 🎨 Chọn Template CV

- **Modern Dark**: Thiết kế đen hiện đại với geometric pattern
- **Classic Purple**: Viền tím cổ điển với sidebar
- **Professional Gray**: Xám chuyên nghiệp với ảnh tròn
- **Simple White**: Trắng đơn giản, tối giản

### 📸 Upload Ảnh Avatar

- Upload ảnh profile từ máy tính
- Preview ngay trước khi tạo CV
- Ảnh được hiển thị trên cả web và PDF

### ✏️ Chỉnh sửa Online

- Click vào bất kỳ trường nào để chỉnh sửa trực tiếp
- Auto-save vào localStorage
- Không mất dữ liệu khi reload trang

### 🔄 Routing & Persistence

- Mỗi CV có URL riêng: `/cv/{id}`
- Dữ liệu lưu trong localStorage
- Share link CV cho người khác xem

### 📥 Export PDF

- Download CV theo đúng template đã chọn
- Bao gồm cả ảnh avatar
- Format chuyên nghiệp, in được ngay

## 🚀 Cách sử dụng

1. **Chọn Template**: Pick CV template bạn thích
2. **Upload Ảnh**: Tải ảnh profile lên (optional)
3. **Điền Form**: Nhập thông tin cá nhân
4. **Generate**: AI tạo CV hoàn chỉnh
5. **Edit**: Click để chỉnh sửa bất kỳ phần nào
6. **Download**: Tải PDF về máy

## 🎯 Templates Available

### 1. Modern Dark

- Nền đen chuyên nghiệp
- Geometric design elements
- 2 cột layout
- Skill bars với progress
- Perfect cho: Designers, Developers, Creative roles

### 2. Simple White (Default)

- Layout trắng sạch sẽ
- Professional formatting
- Header với contact info
- Sections: Experience, Education, Skills
- Perfect cho: All industries

## 📁 Cấu trúc File

```
src/
├── components/
│   ├── CVForm.jsx              # Form nhập liệu + upload ảnh
│   ├── CVRenderer.jsx          # Router cho templates
│   ├── GeneratedCV.jsx         # Simple White template
│   ├── ResumePDF.jsx           # PDF generator
│   ├── TemplateSelector.jsx   # Component chọn template
│   └── templates/
│       └── ModernDarkTemplate.jsx  # Modern Dark template
├── pages/
│   ├── HomePage.jsx            # Trang chủ với form
│   └── CVPreviewPage.jsx       # Trang xem CV
└── App.jsx                     # Router config
```

## 🔧 Tech Stack

- **React** + Vite
- **React Router** - Multi-page routing
- **React PDF Renderer** - PDF export
- **Tailwind CSS** - Styling
- **LocalStorage** - Data persistence
- **Groq AI** - Content generation

## 📝 Ghi chú

- Ảnh được lưu dưới dạng base64 trong localStorage
- Mỗi CV chiếm ~100-500KB tùy kích thước ảnh
- LocalStorage limit: ~5-10MB per domain
- Recommend: Compress ảnh trước khi upload

## 🎨 Thêm Template mới

1. Tạo file trong `components/templates/`
2. Export component với props: `{ data, onEdit, onSave }`
3. Thêm vào `CVRenderer.jsx`
4. Thêm option trong `TemplateSelector.jsx`
5. Update PDF render logic nếu cần

## 🌟 Next Features

- [ ] Thêm nhiều templates (10+)
- [ ] Preview PDF trước khi download
- [ ] Share CV qua link public
- [ ] Export to Word/DOCX
- [ ] Cloud storage integration
- [ ] Multi-language support
