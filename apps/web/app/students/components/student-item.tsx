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
    <BrandBox className='flex h-full w-full flex-col rounded-3xl p-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md'>
      <div className='relative flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-gradient-to-br from-brand-paper via-brand-mist to-[#DCEAF5] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'>
        <div className='brand-dots pointer-events-none absolute inset-0 opacity-40' />
        <Image src={PaperBg} alt='Paper bg' className='relative h-full w-full object-contain p-2 drop-shadow-md' />
      </div>
      <div className='flex flex-1 flex-col p-3'>
        <div className='flex items-start gap-3'>
          <BrandBox variant='purple' className='flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl font-bold'>
            {name.charAt(0).toUpperCase()}
          </BrandBox>
          <div className='min-w-0 flex-1'>
            <h4 className='line-clamp-1 text-xl sm:text-2xl font-bold text-brand-navy'>{name}</h4>
            <Badge size='lg' className='mt-1 rounded-lg bg-brand-mist text-brand-blue'>
              {major}
            </Badge>
          </div>
        </div>
        <CustomTooltip content={bio} className='my-3 overflow-hidden'>
          <p className='line-clamp-3 cursor-help text-base leading-7 text-gray-700'>{bio}</p>
        </CustomTooltip>
        {technology.length > 0 && (
          <div className='mb-3 flex flex-wrap items-center gap-2'>
            {technology.slice(0, 4).map(tech => (
              <Badge key={tech} size='lg' className='rounded-lg bg-brand-mist p-2.5 text-sm font-bold text-brand-blue'>
                {tech}
              </Badge>
            ))}
            {technology.length > 4 && (
              <Badge size='lg' className='rounded-lg bg-brand-mist p-2.5 text-sm font-bold text-brand-navy/70'>
                +{technology.length - 4}
              </Badge>
            )}
          </div>
        )}

        <div className='mt-auto flex items-center gap-2 pt-1'>
          <Link href={`/students/${id}`} className='flex-1'>
            <Button variant='website-purple' className='w-full rounded-xl'>
              عرض الأعمال
            </Button>
          </Link>
          {whatsappNumber && (
            <Link href={`https://wa.me/${whatsappNumber}`} target='_blank' rel='noopener noreferrer' aria-label={`تواصل مع ${name} عبر واتساب`}>
              <Button variant='website-white' className='rounded-xl'>
                <IconMessage className='size-6' stroke={2} />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </BrandBox>
  );
}
export default StudentItem;
