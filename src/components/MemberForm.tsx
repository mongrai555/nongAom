import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { memberSchema, type Member, politicalParties, titleOptions } from '../types/member';

interface MemberFormProps {
  onSubmit: (data: Member) => void;
  onCancel: () => void;
  initialData?: Member;
  isEditing?: boolean;
}

export const MemberForm: React.FC<MemberFormProps> = ({ 
  onSubmit, 
  onCancel, 
  initialData,
  isEditing = false 
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Member>({
    resolver: zodResolver(memberSchema),
    defaultValues: initialData || {
      title: '',
      firstName: '',
      lastName: '',
      photo: '',
      workHistory: '',
      achievements: '',
      ministerPosition: '',
      ministry: '',
      politicalParty: '',
    },
  });

  const handleFormSubmit = (data: Member) => {
    onSubmit(data);
    if (!isEditing) {
      reset();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {isEditing ? 'แก้ไขข้อมูลสมาชิก' : 'เพิ่มสมาชิกใหม่'}
            </h2>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            {/* ข้อมูลพื้นฐาน */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4 text-thai-blue">ข้อมูลพื้นฐาน</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* คำนำหน้า */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    คำนำหน้า <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('title')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white text-black bg-white"
                  >
                    <option value="" className="text-gray-500">เลือกคำนำหน้า</option>
                    {titleOptions.map((title) => (
                      <option key={title} value={title} className="text-black">
                        {title}
                      </option>
                    ))}
                  </select>
                  {errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
                  )}
                </div>

                {/* ชื่อ */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    ชื่อ <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register('firstName')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                    placeholder="กรอกชื่อ"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>

                {/* นามสกุล */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    นามสกุล <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register('lastName')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                    placeholder="กรอกนามสกุล"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              {/* รูปถ่าย */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-black mb-2">
                  รูปถ่าย 2 นิ้ว (URL)
                </label>
                <input
                  type="url"
                  {...register('photo')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                  placeholder="กรอก URL ของรูปถ่าย"
                />
                {errors.photo && (
                  <p className="text-red-500 text-sm mt-1">{errors.photo.message}</p>
                )}
              </div>
            </div>

            {/* ประวัติและผลงาน */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4 text-thai-orange">ประวัติและผลงาน</h3>
              
              {/* ประวัติการทำงาน */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-black mb-2">
                  ประวัติการทำงาน <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register('workHistory')}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                  placeholder="กรอกประวัติการทำงาน"
                />
                {errors.workHistory && (
                  <p className="text-red-500 text-sm mt-1">{errors.workHistory.message}</p>
                )}
              </div>

              {/* ผลงานที่ผ่านมา */}
              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  ผลงานที่ผ่านมา <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register('achievements')}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                  placeholder="กรอกผลงานที่ผ่านมา"
                />
                {errors.achievements && (
                  <p className="text-red-500 text-sm mt-1">{errors.achievements.message}</p>
                )}
              </div>
            </div>

            {/* ตำแหน่งทางการเมือง */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-4 text-thai-red">ตำแหน่งทางการเมือง</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ตำแหน่งรัฐมนตรี */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    ตำแหน่งรัฐมนตรี
                  </label>
                  <input
                    type="text"
                    {...register('ministerPosition')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                    placeholder="เช่น รัฐมนตรีว่าการกระทรวง..."
                  />
                  {errors.ministerPosition && (
                    <p className="text-red-500 text-sm mt-1">{errors.ministerPosition.message}</p>
                  )}
                </div>

                {/* กระทรวง */}
                <div>
                  <label className="block text-sm font-medium text-black mb-2">
                    กระทรวง
                  </label>
                  <input
                    type="text"
                    {...register('ministry')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                    placeholder="เช่น กระทรวงมหาดไทย"
                  />
                  {errors.ministry && (
                    <p className="text-red-500 text-sm mt-1">{errors.ministry.message}</p>
                  )}
                </div>
              </div>

              {/* สังกัดพรรคการเมือง */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-black mb-2">
                  สังกัดพรรคการเมือง <span className="text-red-500">*</span>
                </label>
                <select
                  {...register('politicalParty')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-thai-blue text-black bg-white"
                >
                  <option value="" className="text-gray-500">เลือกพรรคการเมือง</option>
                  {politicalParties.map((party) => (
                    <option key={party} value={party} className="text-black">
                      {party}
                    </option>
                  ))}
                </select>
                {errors.politicalParty && (
                  <p className="text-red-500 text-sm mt-1">{errors.politicalParty.message}</p>
                )}
              </div>
            </div>

            {/* ปุ่มบันทึก/ยกเลิก */}
            <div className="flex justify-end space-x-4 pt-6 border-t">
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-2 border border-gray-300 rounded-md text-black hover:bg-gray-50 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="btn-primary"
              >
                {isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มสมาชิก'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};