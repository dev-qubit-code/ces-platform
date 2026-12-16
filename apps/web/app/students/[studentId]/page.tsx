import {notFound} from 'next/navigation';
import {StudentHero, StudentBio, StudentAvatar, StudentTech, StudentLinkCard} from './_sections';
import {getStudentInfoById} from '@/api/student-infos/api';

interface PageProps {
  params: Promise<{studentId: string}>;
}

async function getStudent(studentId: string) {
  try {
    const response = await getStudentInfoById(studentId);
    return response.data;
  } catch {
    return null;
  }
}

export async function generateMetadata({params}: PageProps) {
  const {studentId} = await params;
  const student = await getStudent(studentId);
  if (!student) return {title: 'الطالب غير موجود'};
  return {
    title: student.name,
    description: student.bio
  };
}

export default async function StudentProfilePage({params}: PageProps) {
  const {studentId} = await params;
  const student = await getStudent(studentId);

  if (!student) {
    notFound();
  }

  return (
    <div className='custom-container mx-auto min-h-screen py-4 md:py-8 selection:bg-black selection:text-white' dir='rtl'>
      <div className='grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-auto'>
        <StudentHero name={student.name} major={student.major} />

        <StudentBio bio={student.bio} />

        <StudentAvatar name={student.name} />

        <StudentTech technologies={student.technology} />

        {student.links.length > 0 && (
          <div className='md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
            {student.links.map((link, index) => (
              <StudentLinkCard key={`${link.key}-${index}`} link={link} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
