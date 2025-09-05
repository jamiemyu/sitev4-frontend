import React from 'react';
import UnderConstructionImage from '../../assets/under_construction.svg?react';

const UnderConstruction: React.FC = () => {
    return (
        <div className="p-4">
            <p>This page is under construction!</p>
            <UnderConstructionImage className="p-4"/>
        </div>
    );
};

export default UnderConstruction;