import React from 'react';

const convertTimestampToDateTime = timestamp => {
  const date = new Date(timestamp);
  const formattedDate = `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const formattedTime = `${String(date.getHours()).padStart(2, '0')}:${String(
    date.getMinutes()
  ).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;

  return { date: formattedDate, time: formattedTime };
};

export default convertTimestampToDateTime;
