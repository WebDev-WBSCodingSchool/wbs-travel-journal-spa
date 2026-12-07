import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import type { PostInput, DbPost } from '@/types';
import { createPost } from '@/data';

const CreatePost = () => {
  const navigate = useNavigate();
  const [{ title, author, image, content }, setForm] = useState<PostInput>({
    title: '',
    author: '',
    image: '',
    content: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      if (!title || !author || !image || !content) {
        throw new Error('All fields are required');
      }
      setLoading(true);
      const newPost: DbPost = await createPost({
        title,
        author,
        image,
        content
      });
      setForm({ title: '', author: '', image: '', content: '' });
      navigate(`/post/${newPost._id}`);
    } catch (error: unknown) {
      const message = (error as { message: string }).message;
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className='md:w-1/2 mx-auto flex flex-col gap-2' onSubmit={handleSubmit}>
      <div className='flex gap-2 justify-between'>
        <fieldset className='fieldset grow'>
          <legend className='fieldset-legend'>Title</legend>
          <input
            name='title'
            value={title}
            onChange={handleChange}
            placeholder='A title for your post...'
            className='input w-full'
          />
        </fieldset>
        <fieldset className='fieldset grow'>
          <legend className='fieldset-legend'>Author</legend>
          <input
            name='author'
            value={author}
            onChange={handleChange}
            placeholder='Your name...'
            className='input w-full'
          />
        </fieldset>
      </div>
      <fieldset className='fieldset'>
        <legend className='fieldset-legend'>Image URL</legend>
        <input
          name='image'
          value={image}
          onChange={handleChange}
          placeholder='The URL of an image for your post...'
          className='input w-full'
        />
      </fieldset>
      <fieldset className='fieldset'>
        <legend className='fieldset-legend'>Content</legend>
        <textarea
          name='content'
          value={content}
          onChange={handleChange}
          className='textarea w-full h-24'
          placeholder='The content of your post...'
        ></textarea>
      </fieldset>
      <button type='submit' className='btn btn-primary self-center' disabled={loading}>
        Create Post
      </button>
    </form>
  );
};

export default CreatePost;
