import BannerSection from './_sections/banner';
import Filters from './_sections/filters';
import StudentsList from './_sections/students-list';
import {Suspense} from 'react';

interface searchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  filter?: string;
}
interface PageProps {
  searchParams: Promise<searchParams>;
}
const page = async ({searchParams}: PageProps) => {
  const params = await searchParams;
  return (
    <div className='custom-container'>
      <BannerSection />
      <div>
        {/* Filter */}
        <Suspense>
          <Filters />
        </Suspense>
        <StudentsList searchParams={params} />
      </div>
    </div>
  );
};

export default page;
