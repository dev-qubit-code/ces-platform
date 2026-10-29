import {notFound} from 'next/navigation';
import {StudentHero, StudentBio, StudentAvatar, StudentTech, StudentLinkCard} from './_sections';
import {getStudentInfoById} from '@/api/student-infos/api';
import {cookies} from 'next/headers';
import {TOKEN_KEY} from '@/lib/constant';

// TODO : Make a Cookie Token variable in ENV for Get All Student
// export async function generateStaticParams() {
//   const cookie = await cookies();
//   const token = cookie.get(TOKEN_KEY)?.value;
//   const response = await getAllStudentInfosByServer({page: 1, pageSize: 1000}, token);
//   const students = response.data.items;
//   return students.map((student: {id: string}) => ({
//     studentId: student.id
//   }));
// }

export async function generateMetadata({params}: PageProps) {
  const {studentId} = await params;
  const cookie = await cookies();
  const token = cookie.get(TOKEN_KEY)?.value;
  const response = await getStudentInfoById(studentId, token);
  const student = response.data;
  return {
    title: student.name,
    description: student.bio
  };
}

interface PageProps {
  params: Promise<{studentId: string}>;
}
export default async function StudentProfilePage({params}: PageProps) {
  const {studentId} = await params;
  const cookie = await cookies();
  const token = cookie.get(TOKEN_KEY)?.value;
  const response = await getStudentInfoById(studentId, token);
  const student = response.data;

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

        <div className='md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {student.links.map((link, index) => (
            <StudentLinkCard key={link.key} link={link} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
