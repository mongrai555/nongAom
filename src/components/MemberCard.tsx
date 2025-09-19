import React, { useState } from 'react';
import { type Member } from '../types/member';

interface MemberCardProps {
  member: Member;
  onEdit: (member: Member) => void;
  onDelete: (id: string) => void;
}

export const MemberCard: React.FC<MemberCardProps> = ({ member, onEdit, onDelete }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleDeleteClick = () => {
    if (member.id && window.confirm('คุณต้องการลบสมาชิกคนนี้หรือไม่?')) {
      onDelete(member.id);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Define party colors
  const getPartyColor = (party: string) => {
    const colors: Record<string, string> = {
      'เพื่อไทย': 'var(--ios-red)',
      'พลังประชารัฐ': 'var(--ios-blue)',
      'ภูมิใจไทย': 'var(--ios-green)',
      'ประชาธิปัตย์': 'var(--ios-purple)',
      'ก้าวไกล': 'var(--ios-orange)',
      'ชาติไทยพัฒนา': 'var(--ios-indigo)',
      'เศรษฐกิจใหม่': 'var(--ios-teal)',
      'พลังไทยรักชาติ': 'var(--ios-pink)'
    };
    return colors[party] || 'var(--ios-gray)';
  };

  return (
    <div 
      className="member-card relative group w-full max-w-sm mx-auto"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* รูปถ่าย */}
      <div className="relative overflow-hidden">
        <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
          {member.photo && !imageError ? (
            <img
              src={member.photo}
              alt={`${member.title} ${member.firstName} ${member.lastName}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              onError={handleImageError}
            />
          ) : (
            <div className="text-gray-400 text-4xl lg:text-6xl">
              👤
            </div>
          )}
          
          {/* โอเวอร์เลย์เมื่อ hover */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        {/* Party Badge */}
        <div className="absolute top-2 right-2">
          <span 
            className="text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg"
            style={{ backgroundColor: getPartyColor(member.politicalParty) }}
          >
            {member.politicalParty}
          </span>
        </div>

        {/* Minister Badge */}
        {member.ministerPosition && (
          <div className="absolute top-2 left-2">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
              🏅 รัฐมนตรี
            </span>
          </div>
        )}
      </div>

      {/* ข้อมูลพื้นฐาน */}
      <div className="p-4">
        <h3 className="text-base lg:text-lg font-bold text-center text-gray-800 mb-3 leading-tight">
          {member.title} {member.firstName} {member.lastName}
        </h3>
        
        {/* ตำแหน่งรัฐมนตรี */}
        {member.ministerPosition && (
          <div className="text-center mb-4 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
            <p className="text-xs lg:text-sm font-bold text-yellow-800 mb-1">
              {member.ministerPosition}
            </p>
            {member.ministry && (
              <p className="text-xs text-yellow-600">
                {member.ministry}
              </p>
            )}
          </div>
        )}

        {/* ปุ่มแก้ไข/ลบ */}
        <div className="flex justify-center space-x-2 mt-4">
          <button
            onClick={() => onEdit(member)}
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs lg:text-sm font-semibold px-3 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            ✏️ แก้ไข
          </button>
          <button
            onClick={handleDeleteClick}
            className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white text-xs lg:text-sm font-semibold px-3 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            🗑️ ลบ
          </button>
        </div>
      </div>

      {/* Tooltip แสดงข้อมูลเมื่อ hover - Hidden on mobile */}
      {showTooltip && (
        <div className="absolute z-20 top-0 left-full ml-4 w-80 bg-white border border-gray-200 rounded-2xl shadow-2xl p-6 transform transition-all duration-300 opacity-0 group-hover:opacity-100 hidden lg:block">
          <div className="space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <h4 className="font-bold text-lg text-gray-800 mb-1">
                {member.title} {member.firstName} {member.lastName}
              </h4>
              <p className="text-sm" style={{ color: getPartyColor(member.politicalParty) }}>
                {member.politicalParty}
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-2" style={{ color: 'var(--ios-blue)' }}>
                💼 ประวัติการทำงาน
              </h4>
              <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {member.workHistory}
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-2" style={{ color: 'var(--ios-orange)' }}>
                🏆 ผลงานที่ผ่านมา
              </h4>
              <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {member.achievements}
              </p>
            </div>
            
            {(member.ministerPosition || member.ministry) && (
              <div>
                <h4 className="font-bold mb-2" style={{ color: 'var(--ios-red)' }}>
                  🏅 ตำแหน่งปัจจุบัน
                </h4>
                <div className="text-sm text-gray-700">
                  {member.ministerPosition && (
                    <p className="font-semibold">{member.ministerPosition}</p>
                  )}
                  {member.ministry && (
                    <p className="text-gray-600">{member.ministry}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};