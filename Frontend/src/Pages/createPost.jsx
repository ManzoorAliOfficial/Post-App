import axios from "axios"
import { useNavigate } from "react-router-dom"

const CreatePost = () => {

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        try {
            const response = await axios.post(
                "http://localhost:3000/create-post",
                formData
            )

            console.log(response.data)

            navigate("/feed")

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <section className="createPost">

                <h1>Create Post</h1>

                <form
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                >

                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        required
                    />

                    <input
                        type="text"
                        name="caption"
                        placeholder="Caption"
                        required
                    />

                    <button type="submit">
                        Upload Post
                    </button>

                </form>

            </section>
        </div>
    )
}

export default CreatePost
