import React from 'react';
import { politicalParties } from '../types/member';

interface PartyFilterProps {
  selectedParty: string;
  onPartyChange: (party: string) => void;
  memberCounts: Record<string, number>;
}

export const PartyFilter: React.FC<PartyFilterProps> = ({ 
  selectedParty, 
  onPartyChange, 
  memberCounts 
}) => {
  const totalMembers = Object.values(memberCounts).reduce((sum, count) => sum + count, 0);

  // Define party colors for iOS style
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
    <div className="ios-card p-6 fade-in-up">
      <div className="flex items-center mb-6">
        <div className="text-3xl mr-3">🏛️</div>
        <h3 className="text-2xl font-bold text-gray-800">กรองตามพรรคการเมือง</h3>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {/* ปุ่มทั้งหมด */}
        <button
          onClick={() => onPartyChange('')}
          className={`party-filter-btn transition-all duration-200 transform hover:scale-105 ${
            selectedParty === ''
              ? 'active shadow-lg'
              : 'hover:shadow-md'
          }`}
          style={{
            backgroundColor: selectedParty === '' ? 'var(--ios-blue)' : 'var(--ios-surface)',
            color: selectedParty === '' ? 'white' : 'var(--ios-gray)',
            borderColor: selectedParty === '' ? 'var(--ios-blue)' : 'var(--ios-gray4)'
          }}
        >
          <span className="text-lg mr-2">🏛️</span>
          ทั้งหมด ({totalMembers})
        </button>

        {/* ปุ่มพรรคการเมืองแต่ละพรรค */}
        {politicalParties.map((party) => {
          const count = memberCounts[party] || 0;
          const partyColor = getPartyColor(party);
          
          if (count === 0) return null; // Hide parties with no members
          
          return (
            <button
              key={party}
              onClick={() => onPartyChange(party)}
              className={`party-filter-btn transition-all duration-200 transform hover:scale-105 ${
                selectedParty === party
                  ? 'active shadow-lg'
                  : 'hover:shadow-md'
              }`}
              style={{
                backgroundColor: selectedParty === party ? partyColor : 'var(--ios-surface)',
                color: selectedParty === party ? 'white' : partyColor,
                borderColor: selectedParty === party ? partyColor : 'var(--ios-gray4)'
              }}
            >
              <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: partyColor }}></span>
              {party} ({count})
            </button>
          );
        })}
      </div>
      
      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          แสดงผล {selectedParty ? memberCounts[selectedParty] || 0 : totalMembers} จาก {totalMembers} สมาชิก
          {selectedParty && (
            <span className="ml-2 font-semibold" style={{ color: getPartyColor(selectedParty) }}>
              ({selectedParty})
            </span>
          )}
        </p>
      </div>
    </div>
  );
};