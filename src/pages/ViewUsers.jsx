import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getChildrenApi } from '../services/userapi';
import { deleteChildApi } from '../services/adminapi';

function ViewUsers() {
  const queryClient = useQueryClient();

  // ✅ Fetch Children with React Query
  const { data: children = [], isLoading, error } = useQuery({
    queryKey: ['children'],
    queryFn: getChildrenApi,
  });

  // ✅ Delete Child Mutation
  const deleteMutation = useMutation({
    mutationFn: deleteChildApi,
    onSuccess: () => {
      alert("Child deleted successfully!");
      queryClient.invalidateQueries(['children']); // Refresh list after delete
    },
    onError: () => {
      alert("Failed to delete child.");
    }
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this child?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading children...</p>;
  if (error) return <p>Error loading children.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Children List</h2>

      {children.length === 0 ? (
        <p>No children found.</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Guardian</th>
              <th>Address</th>
              <th>Phone no</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {children.map((child) => (
              <tr key={child._id}>
                <td>{child.details?.name}</td>
                <td>{child.details?.email}</td>
                <td>{child.age}</td>
                <td>{child.guardian_name}</td>
                <td>{child.address}</td>
                <td>{child.mob_no}</td>
                <td>
                  <button
                    onClick={() => handleDelete(child._id)}
                    style={{ background: "red", color: "#fff", padding: "5px 10px", border: "none", cursor: "pointer" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewUsers;
