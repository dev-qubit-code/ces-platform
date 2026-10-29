import BannerSection from './_sections/banner';
import NewsList from './_sections/news-list';

const page = () => {
  return (
    <div className='custom-container'>
      <BannerSection />
      <NewsList />
    </div>
  );
};

export default page;
