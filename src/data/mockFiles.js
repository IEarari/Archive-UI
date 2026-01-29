export const mockFiles = [
  {
    fileId: 'A-2026-001',
    title: 'مشروع تطوير نظام الأرشفة',
    fileType: 'مشروع تطوير',
    status: 'قيد العمل',
    createdAt: '2026-01-05',
    archiveYear: 2026,
    notes: 'أولوية عالية مع فريق التحول الرقمي',
    attachments: [
      {
        attachmentId: 'ATT-100',
        attachmentType: 'وارد',
        subject: 'كتاب رسمي من وزارة المالية',
        documentDate: '2025-12-28',
        registeredAt: '2026-01-05',
        incomingNumber: 'IN-2026-01',
        outgoingNumber: '',
        relatedParty: 'وزارة المالية',
        fileName: 'budget-memo.pdf',
        notes: 'يتضمن ملاحظات حول الميزانية'
      }
    ],
    persons: [
      {
        firstName: 'ليث',
        fatherName: 'أحمد',
        grandFatherName: 'حسن',
        lastName: 'الرفاعي',
        nationalId: '9876543210'
      }
    ],
    actions: [
      {
        actionType: 'مراجعة',
        actionDate: '2026-01-08',
        takenBy: 'قسم التدقيق',
        department: 'التدقيق الداخلي',
        notes: 'تم استلام الملاحظات الأولى'
      }
    ]
  },
  {
    fileId: 'A-2025-044',
    title: 'إعادة هيكلة ملفات الأرشيف الورقي',
    fileType: 'قرار إداري',
    status: 'مؤرشف',
    createdAt: '2025-08-12',
    archiveYear: 2025,
    notes: 'يحتوي على إجراءات مكتملة',
    attachments: [
      {
        attachmentId: 'ATT-220',
        attachmentType: 'صادر',
        subject: 'تعميم داخلي رقم 12',
        documentDate: '2025-08-20',
        registeredAt: '2025-08-20',
        incomingNumber: '',
        outgoingNumber: 'OUT-2025-44',
        relatedParty: 'ديوان رئاسة الوزراء',
        fileName: 'internal-circular.docx',
        notes: ''
      }
    ],
    persons: [
      {
        firstName: 'نور',
        fatherName: 'إبراهيم',
        grandFatherName: 'سالم',
        lastName: 'الخطيب',
        nationalId: '1231231234'
      }
    ],
    actions: [
      {
        actionType: 'أرشفة',
        actionDate: '2025-09-01',
        takenBy: 'قسم الأرشيف',
        department: 'مركز الوثائق',
        notes: 'تم إغلاق الملف نهائياً'
      }
    ]
  }
];
