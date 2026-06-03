import { useState } from "react";
import api from "../api";

function UploadPhoto() {
  const [employeeId, setEmployeeId] = useState("");
  const [file, setFile] = useState(null);

  const uploadPhoto = async () => {
    const formData = new FormData();

    formData.append("file", file);

    await api.post(
      `/upload/${employeeId}`,
      formData
    );

    alert("Photo Uploaded");
  };

  return (
    <div className="card">
      <h2>Upload Photo</h2>

      <input
        placeholder="Employee ID"
        onChange={(e) =>
          setEmployeeId(e.target.value)
        }
      />

      <input
        type="file"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button onClick={uploadPhoto}>
        Upload
      </button>
    </div>
  );
}

export default UploadPhoto;