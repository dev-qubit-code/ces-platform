import BrandBox from '@/components/brand-box';
import {Badge} from '@repo/ui/components/ui/badge';
import {Button, buttonVariants} from '@repo/ui/components/ui/button';
import {cn} from 'cn';
import Image from 'next/image';
import Link from 'next/link';
import DocIcon from '@/public/doc-icon.png';
import PdfIcon from '@/public/pdf-icon.png';
import {IconDownload} from '@tabler/icons-react';
import {getAllTestsByServer} from '@/api/tests/api';
import {TestType} from '../tests/_components/test-item';
import {getAllNotesByServer} from '@/api/notes/api';
import {TEST_STATUS} from '@/enum/test-status.enum';

interface Test {
  title: string;
  lecturer: string;
  type: TestType;
}
interface Memorize {
  title: string;
  lecturer: string;
}

const MemorizeAndTestSection = async () => {
  const [testResult, notesResult] = await Promise.allSettled([
    getAllTestsByServer({page: 1, pageSize: 4, Status: TEST_STATUS.approved}),
    getAllNotesByServer({page: 1, pageSize: 4})
  ]);

  const listOfTests: Test[] =
    testResult.status === 'fulfilled'
      ? testResult.value.data.items.map(item => ({
          title: item.course,
          lecturer: item.lecturer,
          type: item.type
        }))
      : [];

  const listOfMemorize: Memorize[] =
    notesResult.status === 'fulfilled'
      ? notesResult.value.data.items.map(item => ({
          title: item.name,
          lecturer: item.lectureName || ''
        }))
      : [];

  return (
    <section className='mt-15'>
      <h2 className='text-3xl sm:text-5xl font-bold'>وصـــل حديثاً</h2>
      <p className='text-base sm:text-xl text-text-primary'>آخر ما وافق عليه فريق الجمعية هذا الأسبوع.</p>
      <div className='flex flex-col lg:flex-row gap-5 mt-5'>
        <BrandBox className='p-4 flex-1'>
          <div className='flex justify-between items-center mb-3'>
            <h3 className='text-xl font-bold'>اختبارات</h3>
            <Link href={'/tests'} className={cn(buttonVariants({variant: 'link'}), 'text-[#1468AE] font-bold')}>
              كل الاختبارات
            </Link>
          </div>
          <div>
            {listOfTests.length === 0 ? (
              <p className='py-6 text-center text-sm text-muted-foreground'>لا توجد اختبارات منشورة حاليًا.</p>
            ) : (
              listOfTests.map((item, index) => {
                return (
                  <BrandBox key={index} variant='list-item' className='mb-2 w-full justify-between flex flex-wrap gap-2 items-center p-2 rounded-xl'>
                    <div className='flex items-center gap-3 min-w-0'>
                      <Image src={DocIcon} alt='DocIcon' width={30} height={30} className='shrink-0' />
                      <span className='font-bold break-words'>{item.title}</span>
                    </div>
                    <div className='flex flex-wrap gap-2 me-2'>
                      <Badge size={'lg'} variant={'success-outline'} className='rounded-lg font-bold text-[#1468AE]'>
                        {item.lecturer}
                      </Badge>
                      <Badge size={'lg'} variant={'success-outline'} className='rounded-lg font-bold'>
                        {item.type === 'final' ? 'نهائي' : item.type === 'midterm' ? 'نصفي' : 'شهري'}
                      </Badge>
                    </div>
                  </BrandBox>
                );
              })
            )}
          </div>
        </BrandBox>
        <BrandBox className='p-4 flex-1'>
          <div className='flex justify-between items-center mb-3'>
            <h3 className='text-xl font-bold'>ملازم</h3>
            <Link href={'/memoirs'} className={cn(buttonVariants({variant: 'link'}), 'text-[#1468AE] font-bold')}>
              كل الملازم
            </Link>
          </div>
          <div>
            {listOfMemorize.length === 0 ? (
              <p className='py-6 text-center text-sm text-muted-foreground'>لا توجد ملازم منشورة حاليًا.</p>
            ) : (
              listOfMemorize.map((item, index) => {
                return (
                  <BrandBox key={index} variant='list-item' className='mb-2 w-full justify-between flex items-center gap-2 p-2 rounded-xl'>
                    <div className='flex items-start gap-3 min-w-0'>
                      <Image src={PdfIcon} alt='PdfIcon' width={30} height={30} className='shrink-0' />
                      <div className='flex flex-col min-w-0'>
                        <span className='font-bold break-words'>{item.title}</span>
                        <span className='text-sm text-[#4F6072]'>{item.lecturer}</span>
                      </div>
                    </div>
                    <Link href={'/memoirs'}>
                      <Button variant={'website-primary'} className={'px-3! rounded-xl'} aria-label='تصفح الملازم'>
                        <IconDownload />
                      </Button>
                    </Link>
                  </BrandBox>
                );
              })
            )}
          </div>
        </BrandBox>
      </div>
    </section>
  );
};

export default MemorizeAndTestSection;
