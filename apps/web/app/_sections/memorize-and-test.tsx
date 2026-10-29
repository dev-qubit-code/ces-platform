import BrandBox from '@/components/brand-box';
import {Badge} from '@repo/ui/components/ui/badge';
import {Button} from '@repo/ui/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import DocIcon from '@/public/doc-icon.png';
import PdfIcon from '@/public/pdf-icon.png';
import {IconDownload} from '@tabler/icons-react';
import {getAllTestsByServer} from '@/api/tests/api';
import {cookies} from 'next/headers';
import {TestType} from '../tests/_components/test-item';
import {getAllNotesByServer} from '@/api/notes/api';
import { TOKEN_KEY } from '@/lib/constant';

interface Test {
  title: string;
  lecturer: string;
  type: TestType;
}
interface Memorize {
  title: string;
  lecturer: string;
  url: string;
}

const MemorizeAndTestSection = async () => {
  const cookie = await cookies();
  const token = cookie.get(TOKEN_KEY)?.value;
  const testResponse = await getAllTestsByServer({page: 1, pageSize: 4}, token);
  const memorizeResponse = await getAllNotesByServer({page: 1, pageSize: 4}, token);
  const listOfTests: Test[] = testResponse.data.items.map(item => {
    return {
      title: item.course,
      lecturer: item.lecturer,
      type: item.type
    };
  });
  const listOfMemorize: Memorize[] = memorizeResponse.data.items.map(item => {
    return {
      title: item.name,
      lecturer: item.lectureName || '',
      url: item.link || ''
    };
  });
  return (
    <section className='mt-15'>
      <h2 className='text-5xl font-bold'>وصـــل حديثاً</h2>
      <p className='text-xl text-text-primary'>آخر ما وافق عليه فريق الجمعية هذا الأسبوع.</p>
      <div className='flex gap-5 mt-5'>
        <BrandBox className='p-4 flex-1'>
          <div className='flex justify-between items-center mb-3'>
            <h3 className='text-xl font-bold'>اختبارات</h3>
            <Link href={'/tests'}>
              <Button variant={'link'} className={'text-[#1468AE] font-bold'}>
                كل الاختبارات
              </Button>
            </Link>
          </div>
          <div>
            {listOfTests.map((item, index) => {
              return (
                <BrandBox key={index} variant='list-item' className='mb-2 w-full justify-between flex items-center p-2 rounded-xl'>
                  <div key={index} className='flex items-center gap-3'>
                    <Image src={DocIcon} alt='DocIcon' width={30} height={30} />
                    <span className='font-bold'>{item.title}</span>
                  </div>
                  <div className='flex gap-2 me-2'>
                    <Badge size={'lg'} variant={'success-outline'} className='rounded-lg font-bold text-[#1468AE]'>
                      {item.lecturer}
                    </Badge>
                    <Badge size={'lg'} variant={'success-outline'} className='rounded-lg font-bold'>
                      {item.type === 'final' ? 'نهائي' : 'نصفي'}
                    </Badge>
                  </div>
                </BrandBox>
              );
            })}
          </div>
        </BrandBox>
        <BrandBox className='p-4 flex-1'>
          <div className='flex justify-between items-center mb-3'>
            <h3 className='text-xl font-bold'>ملازم</h3>
            <Link href={'/memoirs'}>
              <Button variant={'link'} className={'text-[#1468AE] font-bold'}>
                كل الملازم
              </Button>
            </Link>
          </div>
          <div>
            {listOfMemorize.map((item, index) => {
              return (
                <BrandBox key={index} variant='list-item' className='mb-2 w-full justify-between flex items-center p-2 rounded-xl'>
                  <div key={index} className='flex items-start gap-3'>
                    <Image src={PdfIcon} alt='PdfIcon' width={30} height={30} />
                    <div className='flex flex-col'>
                      <span className='font-bold'>{item.title}</span>
                      <span className='text-sm text-[#4F6072]'> مستوى {item.lecturer}</span>
                    </div>
                  </div>
                  <Button variant={'website-primary'} className={'px-3! rounded-xl'}>
                    <IconDownload />
                  </Button>
                </BrandBox>
              );
            })}
          </div>
        </BrandBox>
      </div>
    </section>
  );
};

export default MemorizeAndTestSection;
