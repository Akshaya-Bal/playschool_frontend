import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTeachersApi } from '../services/teacherapi';
import { deleteTeacherApi } from '../services/adminapi';

function ViewTeachers() {
  const queryClient = useQueryClient();

  // ✅ Fetch Teachers using React Query
  const { data: teachers = [], isLoading, error } = useQuery({
    queryKey: ['teachers'],
    queryFn: getTeachersApi,
  });

  // ✅ Delete Teacher Mutator
  const deleteMutation = useMutation({
    mutationFn: deleteTeacherApi,
    onSuccess: () => {
      alert("Teacher deleted successfully!");
      queryClient.invalidateQueries(['teachers']);
    },
    onError: () => {
      alert("Failed to delete teacher.");
    }
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading teachers...</p>;
  if (error) return <p>Error loading teachers.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Teachers List</h2>

      {teachers.length === 0 ? (
        <p>No teachers found.</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Qualification</th>
              <th>Address</th>
              <th>Phone No</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr key={teacher._id}>
                <td>{teacher.details?.name}</td>
                <td>{teacher.details?.email}</td>
                <td>{teacher.age}</td>
                <td>{teacher.gender}</td>
                <td>{teacher.qualification}</td>
                <td>{teacher.address}</td>
                <td>{teacher.mob_no}</td>
                <td>
                  <button
                    onClick={() => handleDelete(teacher._id)}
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

export default ViewTeachers;
