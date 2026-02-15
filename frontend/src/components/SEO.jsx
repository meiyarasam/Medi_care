import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description }) => (
    <Helmet>
        <title>{title} | MediCare Plus</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={`${title} | MediCare Plus`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
    </Helmet>
);

export default SEO;
