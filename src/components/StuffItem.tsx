"use client";

import { Stuff } from '../../generated/prisma/client';
import { Button } from 'react-bootstrap';
import { deleteStuff } from '@/lib/dbActions';
import Link from 'next/link';

const StuffItem = ({ name, quantity, condition, id }: Stuff) => {

  return (
    <tr>
      <td>{name}</td>
      <td>{quantity}</td>
      <td>{condition}</td>
      <td>
        <Link href={`/edit/${id}`}>Edit</Link></td>
      <td>
      <Button
        size="sm"
        variant="danger"
        onClick={async () => {
          try {
            await deleteStuff(id);
          } catch (err) {
            console.error("Failed to remove item:", err);
          }
        }}
      >
          🗑️
        </Button>
      </td>
    </tr>
  );

};

export default StuffItem;

