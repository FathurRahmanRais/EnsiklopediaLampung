import '@/Global.scss';
import '@/styles/App.scss';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ButtonPagination = ({ pageNumber, currentPage, totalPages }) => {
  const navigate = useNavigate();
  const showListAndNavigate = (pageNumber)=> {
    const nextPage = parseInt(pageNumber, 10) + 1;
    if (currentPage < totalPages) {
     navigate(`/ensiklopedia-lampung/pages/${nextPage}`);
    }
  }
  
  const undoListAndNavigate = (pageNumber)=> {
   const undoPage = parseInt(pageNumber, 10) - 1;
    if (undoPage < totalPages) {
     navigate(`/ensiklopedia-lampung/pages/${undoPage}`);
    }
  }
  return (
   <div className="container-button-pagination center-flx">
   <button className="button-wrapper wrapper-flex padding-button" onClick={() => undoListAndNavigate(pageNumber)} disabled={currentPage == 1} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
    <ArrowLeft size={14} />
    <p className="tiny-bold" style={{ margin: 0 }}>PREVIOUS</p>
   </button>
   <div className="button-wrapper tiny-bold padding-button">PAGE {pageNumber} OF {totalPages}</div>
   <button className="button-wrapper wrapper-flex padding-button" onClick={() => showListAndNavigate(pageNumber)} disabled={currentPage >= totalPages} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
     <p className="tiny-bold" style={{ margin: 0 }}>NEXT</p>
     <ArrowRight size={14} />
    </button>
   </div>
  )
}

export default ButtonPagination;