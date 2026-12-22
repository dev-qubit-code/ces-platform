import {notFound} from 'next/navigation';
import {StudentHero, StudentBio, StudentAvatar, StudentTech, StudentLinkCard} from './_sections';
import {getStudentInfoById} from '@/lib/api/student-infos/api';
import type {Metadata} from 'next';
import {SITE_NAME, absoluteUrl} from '@/lib/site';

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

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {studentId} = await params;
  const student = await getStudent(studentId);
  if (!student) return {title: 'الطالب غير موجود'};
  const description = student.bio?.slice(0, 160) || `ملف أعمال الطالب ${student.name} في ${SITE_NAME}${student.major ? ` - ${student.major}` : ''}`;
  const url = `/students/${studentId}`;
  return {
    title: student.name,
    description,
    keywords: [student.name, student.major, 'أعمال الطلاب', 'مشاريع طلابية', SITE_NAME].filter((value): value is string => Boolean(value)),
    alternates: {
      canonical: url
    },
    openGraph: {
      type: 'profile',
      title: student.name,
      description,
      url,
      siteName: SITE_NAME,
      images: ['/opengraph-image']
    },
    twitter: {
      card: 'summary_large_image',
      title: student.name,
      description,
      images: ['/opengraph-image']
    }
  };
}

export default async function StudentProfilePage({params}: PageProps) {
  const {studentId} = await params;
  const student = await getStudent(studentId);

  if (!student) {
    notFound();
  }

  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: student.name,
      description: student.bio || undefined,
      jobTitle: student.major || undefined,
      knowsAbout: student.technology,
      url: absoluteUrl(`/students/${studentId}`),
      sameAs: student.links.map(link => (/^https?:\/\//i.test(link.name) ? link.name : `https://${link.name}`)).filter(Boolean)
    }
  };

  return (
    <div className='xl:container xl:mx-auto px-3 md:px-5 lg:px-10 xl:px-25 pt-24 mx-auto min-h-screen py-4 md:py-8 selection:bg-black selection:text-white' dir='rtl'>
      <script type='application/ld+json' dangerouslySetInnerHTML={{__html: JSON.stringify(profileJsonLd)}} />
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
