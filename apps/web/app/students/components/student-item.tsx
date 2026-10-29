import BrandBox from '@/components/brand-box';
import Image from 'next/image';
import PaperBg from '@/public/home/paper.png';
import {Badge} from '@repo/ui/components/ui/badge';
import {Button} from '@repo/ui/components/ui/button';
import {IconMessage} from '@tabler/icons-react';
import Link from 'next/link';
import CustomTooltip from '@/components/custom-tooltip';
export interface StudentLink {
  key: string;
  name: string;
}
export interface TStudent {
  id: string;
  name: string;
  major: string;
  bio: string;
  technology: string[];
  links: StudentLink[];
  whatsappNumber: string;
}

function StudentItem({name, id, major, technology, bio, whatsappNumber}: TStudent) {
  return (
    <BrandBox className='flex flex-col w-full p-3 rounded-3xl'>
      <div className='flex justify-center items-center rounded-xl bg-[#FFF4CC] shadow-[inset_-4px_-4px_10px_rgba(255,255,255,0.749),inset_4px_6px_12px_rgba(28,42,57,0.161)]'>
        <Image src={PaperBg} alt='Paper bg' className='object-cover' />
      </div>
      <div className='flex-1 p-3 flex flex-col'>
        <div className='flex items-start gap-3'>
          <BrandBox variant='purple' className='font-bold text-3xl min-w-12 min-h-12 flex items-center justify-center rounded-xl'>
            {name.charAt(0).toUpperCase()}
          </BrandBox>
          <div className='min-w-0 flex-1'>
            <h4 className='text-2xl font-bold'>{name}</h4>
            <Badge size='lg' className='my-2 rounded-lg bg-[#F1EDFE] text-[#33287A]'>
              {major}
            </Badge>
          </div>
        </div>
        <CustomTooltip content={bio} className='mb-3 overflow-hidden'>
          <p className='text-lg text-gray-700  cursor-help'>{bio.length > 150 ? `${bio.slice(0, 150)}...` : bio}</p>
        </CustomTooltip>
        <div className='flex flex-wrap items-center gap-2 my-2'>
          {technology.map(tech => (
            <Badge key={tech} size='lg' className='p-3 bg-[#F1EDFE] text-[#33287A] text-md font-bold rounded-lg'>
              {tech}
            </Badge>
          ))}
        </div>

        <div className='flex items-center gap-2'>
          <Link href={`students/${id}`} className='flex-1'>
            <Button variant='website-purple' className='w-full rounded-xl'>
              عرض الأعمال
            </Button>
          </Link>
          <Link href={`https://wa.me/${whatsappNumber}`} target='_blank' rel='noopener noreferrer'>
            <Button variant='website-white'>
              <IconMessage className='size-6 rounded-xl' stroke={2} />
            </Button>
          </Link>
        </div>
      </div>
    </BrandBox>
  );
}
export default StudentItem;
