import API from "../api/axios";

export const uploadDataset = async (formData) => {

    const response = await API.post(
        "/dataset/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;

};