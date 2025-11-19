import React from 'react'
import { useDispatch } from 'react-redux';

import {
    setPage,
    setPageSize,

} from '../store/slices/filtersSlice';


const Paginate = ({ pagination }) => {

    const dispatch = useDispatch()
    const handlePageChange = (page) => {
        dispatch(setPage(page));
    };

    const handlePageSizeChange = (e) => {
        dispatch(setPageSize(Number(e.target.value)));
    };

    return (
        <>
            {pagination && pagination.total_pages > 1 && (
                <div className="pagination-controls bottom">
                    Total Pages :  {pagination.total_pages} - Current Page {pagination.current_page}
                   <span style={{ marginLeft: '2.5rem' }}></span>
                    <button
                        onClick={() => handlePageChange(1)}
                        disabled={!pagination.has_previous}
                        className="pagination-btn" >
                        First
                    </button>
                    <button
                        onClick={() => handlePageChange(pagination.current_page - 1)}
                        disabled={!pagination.has_previous}
                        className="pagination-btn" >
                        Previous
                    </button>
                    <button
                        onClick={() => handlePageChange(pagination.current_page + 1)}
                        disabled={!pagination.has_next}
                        className="pagination-btn" >
                        Next
                    </button>
                    <button
                        onClick={() => handlePageChange(pagination.total_pages)}
                        disabled={!pagination.has_next}
                        className="pagination-btn" >
                        Last
                    </button>
                </div>
            )}
        </>
    )
}

export default Paginate