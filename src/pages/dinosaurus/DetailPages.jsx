import React, { useState, useEffect } from 'react';
import NotFound from '@/pages/main/NotFound';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import fetchDinosaurus from '@/features/hooks/fetchDinosaurus';
import Loading from '@/components/common/Loading';
import Header from '@/components/layout/header';
import Navbar from '@/components/layout/navbar';
import SpeciesDetail from '@/components/common/SpeciesDetail';
import HeadingSpecies from '@/components/common/HeadingSpecies';

const DetailPages = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { species } = useParams();
  const [detail, setDetail] = useState([]);
  const [isSpecies, setIsSpecies] = useState([]);
  const [dinoId, setDinoId] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { datas } = location.state || {};
  const validateLetterLess = isSpecies.some(name => name.toLocaleLowerCase() === species.toLocaleLowerCase());
  
  const fetchData = async () => {
   try {
    const result = await fetchDinosaurus(setIsSpecies, setIsLoading, setError, 1200);
    if (result) {
      const getSpecies = result.map((props) => props.nama.split(' ').join('').toLocaleLowerCase());
      setDetail(result);
      setIsSpecies(getSpecies);
    }
    } catch (error) {
     console.log('terjadi eror', error)
    }
  }
  
  useEffect(() => {
   document.title = 'Ensiklopedia Lampung';
   fetchData();
   
   if (datas) { 
    setIsSpecies(datas);
    setTimeout(() => {
     setIsLoading(false);
    }, 800);
   }
  }, [datas]);
  
  useEffect(() => {
   if (detail && detail.length > 0) {
     const formatName = nama => nama.toLowerCase().replace(/\s+/g, '');
     const getDinoId = detail.find(dino => formatName(dino.nama) === species);
     setDinoId(getDinoId);
   }
  }, [detail, species]);
  
  return (
   <>
     {isLoading ? (
       <Loading type='null' />
     ) : (!validateLetterLess || !dinoId ? (
        <NotFound />
       ) : (
        <div className="container wrapper-column" style={{ width: '100%', maxWidth: '1040px', margin: '0 auto', padding: '80px 20px 90px 20px' }}>
          <Header title={dinoId.nama || species} useBack={["arrow-back"]} />
          <HeadingSpecies props={detail} id={dinoId} />
          <SpeciesDetail props={detail} id={dinoId} />
          <Navbar />
        </div>
       )
     )}
   </>
  )
}

export default DetailPages;
