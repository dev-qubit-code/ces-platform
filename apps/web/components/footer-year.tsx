'use client';
import {useEffect, useState} from 'react';

const FooterYear = () => {
  const [year, setYear] = useState<string>('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(String(new Date().getFullYear()));
  }, []);

  return <>{year}</>;
};

export default FooterYear;
