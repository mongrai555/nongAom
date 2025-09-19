import React, { useState, useMemo } from 'react';
import { type Member } from './types/member';
import { MemberForm } from './components/MemberForm';
import { MemberCard } from './components/MemberCard';
import { PartyFilter } from './components/PartyFilter';
import './App.css';

// ข้อมูลสมาชิกตัวอย่าง - 3 คนต่อพรรค
const initialMembers: Member[] = [
  // พรรคเพื่อไทย
  {
    id: '1',
    title: 'นาย',
    firstName: 'สมชาย',
    lastName: 'วงษ์ไทย',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
    workHistory: 'อดีตนักธุรกิจและผู้ประกอบการด้านเทคโนโลยี มีประสบการณ์ในการบริหารงานมากว่า 20 ปี เคยดำรงตำแหน่งผู้บริหารระดับสูงในบริษัทชั้นนำหลายแห่ง',
    achievements: 'ผลักดันโครงการดิจิทัลไทยแลนด์ 4.0 สร้างงานให้กับประชาชนกว่า 50,000 ตำแหน่ง พัฒนาระบบการศึกษาออนไลน์สำหรับเด็กในพื้นที่ห่างไกล',
    ministerPosition: 'รัฐมนตรีว่าการกระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม',
    ministry: 'กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม',
    politicalParty: 'เพื่อไทย'
  },
  {
    id: '2',
    title: 'นางสาว',
    firstName: 'วิภาวี',
    lastName: 'สินธุ์ชัย',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b913?w=400&h=500&fit=crop&crop=face',
    workHistory: 'ทนายความผู้เชี่ยวชาญด้านกฎหมายรัฐธรรมนูญ อดีตอาจารย์มหาวิทยาลัยธรรมศาสตร์ มีประสบการณ์ด้านกฎหมายมากกว่า 15 ปี',
    achievements: 'ร่างกฎหมายคุ้มครองผู้บริโภคฉบับใหม่ สนับสนุนสิทธิสตรีและเด็ก ผลักดันการปฏิรูปกระบวนการยุติธรรม',
    politicalParty: 'เพื่อไทย'
  },
  {
    id: '3',
    title: 'ดร.',
    firstName: 'ประยุทธ',
    lastName: 'กิตติศักดิ์',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
    workHistory: 'แพทย์ผู้เชี่ยวชาญด้านสาธารณสุข อดีตผู้อำนวยการโรงพยาบาล มีประสบการณ์ด้านการแพทย์และการบริหารจัดการมากกว่า 25 ปี',
    achievements: 'พัฒนาระบบสาธารณสุขชุมชน ลดอัตราการตายของทารกแรกเกิด สร้างโครงการหลักประกันสุขภาพถ้วนหน้า',
    politicalParty: 'เพื่อไทย'
  },

  // พรรคพลังประชารัฐ
  {
    id: '4',
    title: 'พลเอก',
    firstName: 'วิรัช',
    lastName: 'สุทธิประภา',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
    workHistory: 'อดีตทหารอาชีพ ดำรงตำแหน่งผู้บัญชาการทหารบก มีประสบการณ์ด้านความมั่นคงและป้องกันประเทศมากกว่า 30 ปี',
    achievements: 'เสริมสร้างความมั่นคงชายแดน พัฒนาระบบป้องกันประเทศให้ทันสมัย ส่งเสริมความร่วมมือด้านความมั่นคงในอาเซียน',
    ministerPosition: 'รัฐมนตรีว่าการกระทรวงกลาโหม',
    ministry: 'กระทรวงกลาโหม',
    politicalParty: 'พลังประชารัฐ'
  },
  {
    id: '5',
    title: 'นาง',
    firstName: 'สุภาพร',
    lastName: 'เจริญสุข',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักเศรษฐศาสตร์และนักการเงิน อดีตผู้บริหารธนาคารแห่งประเทศไทย มีประสบการณ์ด้านการเงินการคลังมากกว่า 20 ปี',
    achievements: 'บริหารจัดการเศรษฐกิจในช่วงวิกฤต พัฒนาระบบการเงินดิจิทัล ส่งเสริมการลงทุนต่างประเทศ',
    politicalParty: 'พลังประชารัฐ'
  },
  {
    id: '6',
    title: 'นาย',
    firstName: 'อนุชา',
    lastName: 'บุญเรือง',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face',
    workHistory: 'วิศวกรโยธาและนักพัฒนาเมือง อดีตผู้อำนวยการกรมโยธาธิการและผังเมือง มีประสบการณ์ด้านการพัฒนาโครงสร้างพื้นฐานมากกว่า 18 ปี',
    achievements: 'พัฒนาโครงการรถไฟความเร็วสูง สร้างระบบขนส่งมวลชนในกรุงเทพฯ ปรับปรุงระบบการจราจร',
    politicalParty: 'พลังประชารัฐ'
  },

  // พรรคภูมิใจไทย
  {
    id: '7',
    title: 'นาย',
    firstName: 'ธีรพงษ์',
    lastName: 'ชัยวัฒน์',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&crop=face',
    workHistory: 'อดีตนักการเมืองท้องถิ่น นายกเทศมนตรีเมืองขอนแก่น มีประสบการณ์ด้านการบริหารจัดการท้องถิ่นมากกว่า 12 ปี',
    achievements: 'พัฒนาเมืองขอนแก่นให้เป็นศูนย์กลางภาคอีสาน สร้างระบบขนส่งสาธารณะ ส่งเสริมการท่องเที่ยวเชิงวัฒนธรรม',
    ministerPosition: 'รัฐมนตรีว่าการกระทรวงมหาดไทย',
    ministry: 'กระทรวงมหาดไทย',
    politicalParty: 'ภูมิใจไทย'
  },
  {
    id: '8',
    title: 'นางสาว',
    firstName: 'พิมพ์ใจ',
    lastName: 'รัตนโชติ',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักวิชาการด้านการศึกษา อดีตอธิการบดีมหาวิทยาลัยเกษตรศาสตร์ มีประสบการณ์ด้านการศึกษามากกว่า 22 ปี',
    achievements: 'ปฏิรูปหลักสูตรการศึกษาให้ทันสมัย พัฒนาครูและบุคลากรทางการศึกษา ส่งเสริมการศึกษาดิจิทัล',
    politicalParty: 'ภูมิใจไทย'
  },
  {
    id: '9',
    title: 'นาย',
    firstName: 'สมศักดิ์',
    lastName: 'เกียรติก้อง',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop&crop=face',
    workHistory: 'เกษตรกรและผู้ประกอบการด้านเกษตร ประธานสหกรณ์การเกษตรจังหวัดสุรินทร์ มีประสบการณ์ด้านการเกษตรมากกว่า 25 ปี',
    achievements: 'พัฒนาเกษตรกรรมยั่งยืน ส่งเสริมเกษตรอินทรีย์ สร้างแบรนด์สินค้าเกษตรไทย',
    politicalParty: 'ภูมิใจไทย'
  },

  // พรรคประชาธิปัตย์
  {
    id: '10',
    title: 'นาย',
    firstName: 'เจษฎา',
    lastName: 'ธนากิจ',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักการเมืองรุ่นใหม่ อดีตนักศึกษาทุนรัฐบาลในต่างประเทศ มีประสบการณ์ด้านการต่างประเทศและการค้าระหว่างประเทศ',
    achievements: 'เจรจาข้อตกลงการค้าเสรีกับหลายประเทศ ส่งเสริมการลงทุนจากต่างประเทศ พัฒนาความสัมพันธ์ทางการทูต',
    ministerPosition: 'รัฐมนตรีว่าการกระทรวงต่างประเทศ',
    ministry: 'กระทรวงต่างประเทศ',
    politicalParty: 'ประชาธิปัตย์'
  },
  {
    id: '11',
    title: 'ดร.',
    firstName: 'วิมลวรรณ',
    lastName: 'จิตต์สว่าง',
    photo: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักวิจัยด้านสิ่งแวดล้อม อดีตผู้อำนวยการสำนักงานนโยบายและแผนทรัพยากรธรรมชาติและสิ่งแวดล้อม',
    achievements: 'พัฒนานโยบายการจัดการขยะแบบครบวงจร ส่งเสริมพลังงานทดแทน อนุรักษ์ความหลากหลายทางชีวภาพ',
    politicalParty: 'ประชาธิปัตย์'
  },
  {
    id: '12',
    title: 'นาย',
    firstName: 'กิตติพงษ์',
    lastName: 'นิติกุล',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face',
    workHistory: 'ทนายความและอดีตตุลาการศาลปกครอง มีประสบการณ์ด้านกฎหมายและการบริหารงานยุติธรรมมากกว่า 20 ปี',
    achievements: 'ปฏิรูปกระบวนการยุติธรรม พัฒนาระบบศาลดิจิทัล เพิ่มประสิทธิภาพการดำเนินคดี',
    politicalParty: 'ประชาธิปัตย์'
  },

  // พรรคก้าวไกล
  {
    id: '13',
    title: 'นาย',
    firstName: 'ชัยยา',
    lastName: 'อนาคตใส',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักเคลื่อนไหวเพื่อประชาธิปไตย อดีตนักศึกษาผู้นำ มีประสบการณ์ด้านการพัฒนาสังคมและการเมืองมากกว่า 10 ปี',
    achievements: 'ผลักดันการปฏิรูปการเมือง ส่งเสริมสิทธิเสรีภาพของประชาชน พัฒนาระบบการมีส่วนร่วมของประชาชน',
    politicalParty: 'ก้าวไกล'
  },
  {
    id: '14',
    title: 'นางสาว',
    firstName: 'สิรินทร์',
    lastName: 'ก้าวหน้า',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักเทคโนโลยีและผู้ประกอบการสตาร์ทอัพ มีประสบการณ์ด้านนวัตกรรมและเทคโนโลยีมากกว่า 8 ปี',
    achievements: 'พัฒนาแอปพลิเคชันเพื่อการศึกษา ส่งเสริมธุรกิจสตาร์ทอัพ สร้างระบบอีคอมเมิร์ซสำหรับชุมชน',
    politicalParty: 'ก้าวไกล'
  },
  {
    id: '15',
    title: 'นาย',
    firstName: 'ธนากร',
    lastName: 'สร้างสรรค์',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&crop=face',
    workHistory: 'นักสื่อสารมวลชนและนักเขียน อดีตบรรณาธิการหนังสือพิมพ์ มีประสบการณ์ด้านสื่อและการสื่อสารมากกว่า 15 ปี',
    achievements: 'ส่งเสริมเสรีภาพสื่อมวลชน พัฒนาสื่อดิจิทัลเพื่อประชาชน ต่อต้านข่าวปลอม',
    politicalParty: 'ก้าวไกล'
  }
];

function App() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [selectedParty, setSelectedParty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // กรองสมาชิกตามพรรคการเมืองและคำค้นหา
  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const matchesParty = selectedParty === '' || member.politicalParty === selectedParty;
      const matchesSearch = searchTerm === '' || 
        `${member.title} ${member.firstName} ${member.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.politicalParty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.ministerPosition && member.ministerPosition.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (member.ministry && member.ministry.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesParty && matchesSearch;
    });
  }, [members, selectedParty, searchTerm]);

  // นับจำนวนสมาชิกแต่ละพรรค
  const memberCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    members.forEach(member => {
      counts[member.politicalParty] = (counts[member.politicalParty] || 0) + 1;
    });
    return counts;
  }, [members]);

  // เพิ่มสมาชิกใหม่
  const handleAddMember = (memberData: Member) => {
    const newMember = {
      ...memberData,
      id: Date.now().toString(), // Simple ID generation
    };
    setMembers(prev => [...prev, newMember]);
    setShowForm(false);
  };

  // แก้ไขสมาชิก
  const handleEditMember = (memberData: Member) => {
    if (editingMember && editingMember.id) {
      setMembers(prev => 
        prev.map(member => 
          member.id === editingMember.id 
            ? { ...memberData, id: editingMember.id }
            : member
        )
      );
      setEditingMember(null);
    }
  };

  // ลบสมาชิก
  const handleDeleteMember = (id: string) => {
    setMembers(prev => prev.filter(member => member.id !== id));
  };

  // เปิดฟอร์มแก้ไข
  const handleOpenEditForm = (member: Member) => {
    setEditingMember(member);
    setShowForm(false);
  };

  // ปิดฟอร์ม
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingMember(null);
  };

  return (
    <div className="app-container">
      {/* Header Window */}
      <div className="window">
        <div className="window-header">
          <div className="window-controls">
            <div className="window-control close"></div>
            <div className="window-control minimize"></div>
            <div className="window-control maximize"></div>
          </div>
          <div className="window-title">
            <span>🏛️</span>
            ทำเนียบรายชื่อสมาชิกสภาผู้แทนราษฎร
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary px-4 py-2 text-sm font-semibold rounded-lg"
          >
            <span>+</span>
            <span>เพิ่มสมาชิก</span>
          </button>
        </div>
        <div className="window-content">
          <p className="text-gray-600 text-center">
            ระบบจัดการข้อมูลสมาชิกสภาผู้แทนราษฎรแห่งประเทศไทย
          </p>
        </div>
      </div>

      {/* Desktop Layout for Windows */}
      <div className="desktop-layout">
        {/* Search Window */}
        <div className="window">
          <div className="window-header">
            <div className="window-controls">
              <div className="window-control close"></div>
              <div className="window-control minimize"></div>
              <div className="window-control maximize"></div>
            </div>
            <div className="window-title">
              <span>🔍</span>
              ค้นหาสมาชิก
            </div>
          </div>
          <div className="window-content">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหาด้วยชื่อ-นามสกุล, พรรคการเมือง..."
              className="w-full px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
            <button
              onClick={() => setSelectedParty('')}
              className="btn-secondary mt-4 w-full"
            >
              แสดงทั้งหมด
            </button>
          </div>
        </div>

        {/* Statistics Window */}
        <div className="window">
          <div className="window-header">
            <div className="window-controls">
              <div className="window-control close"></div>
              <div className="window-control minimize"></div>
              <div className="window-control maximize"></div>
            </div>
            <div className="window-title">
              <span>📈</span>
              สถิติข้อมูล
            </div>
          </div>
          <div className="window-content">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{members.length}</div>
                <div className="text-sm text-gray-600">สมาชิกทั้งหมด</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{members.filter(m => m.ministerPosition).length}</div>
                <div className="text-sm text-gray-600">รัฐมนตรี</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{Object.keys(memberCounts).length}</div>
                <div className="text-sm text-gray-600">พรรคการเมือง</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{filteredMembers.length}</div>
                <div className="text-sm text-gray-600">ผลการค้นหา</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Party Filter Window */}
      <div className="window">
        <div className="window-header">
          <div className="window-controls">
            <div className="window-control close"></div>
            <div className="window-control minimize"></div>
            <div className="window-control maximize"></div>
          </div>
          <div className="window-title">
            <span>🏛️</span>
            กรองตามพรรคการเมือง
          </div>
        </div>
        <div className="window-content">
          <PartyFilter 
            selectedParty={selectedParty}
            onPartyChange={setSelectedParty}
            memberCounts={memberCounts}
          />
        </div>
      </div>

      {/* Members Grid Window */}
      {filteredMembers.length > 0 ? (
        <div className="window">
          <div className="window-header">
            <div className="window-controls">
              <div className="window-control close"></div>
              <div className="window-control minimize"></div>
              <div className="window-control maximize"></div>
            </div>
            <div className="window-title">
              <span>👥</span>
              รายชื่อสมาชิก ({filteredMembers.length} คน)
            </div>
          </div>
          <div className="window-content">
            <div className="members-grid">
              {filteredMembers.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onEdit={handleOpenEditForm}
                  onDelete={handleDeleteMember}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="window">
          <div className="window-header">
            <div className="window-controls">
              <div className="window-control close"></div>
              <div className="window-control minimize"></div>
              <div className="window-control maximize"></div>
            </div>
            <div className="window-title">
              <span>📭</span>
              ไม่พบข้อมูล
            </div>
          </div>
          <div className="window-content text-center py-12">
            <div className="text-6xl mb-6">🏛️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              {members.length === 0 ? 'ยังไม่มีสมาชิกในระบบ' : 'ไม่พบสมาชิกที่ตรงกับเงื่อนไขการค้นหา'}
            </h3>
            <p className="text-gray-500 text-base mb-6">
              {members.length === 0 
                ? 'เริ่มต้นโดยการเพิ่มสมาชิกคนแรก' 
                : 'ลองใช้คำค้นหาอื่น หรือเลือกพรรคการเมืองอื่น'
              }
            </p>
            {members.length === 0 && (
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary px-8 py-4 text-lg rounded-xl"
              >
                <span className="text-xl mr-2">+</span>
                เพิ่มสมาชิกแรก
              </button>
            )}
          </div>
        </div>
      )}

      {/* Forms */}
      {showForm && (
        <MemberForm
          onSubmit={handleAddMember}
          onCancel={handleCloseForm}
        />
      )}

      {editingMember && (
        <MemberForm
          onSubmit={handleEditMember}
          onCancel={handleCloseForm}
          initialData={editingMember}
          isEditing
        />
      )}
    </div>
  );
}

export default App;
