import { useState, useEffect } from 'react';
import { MessageSquare, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useGetComments, useCreateComment } from '@/hooks/useQueries';

export function CommentsSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    comment: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const { data: comments, isLoading, refetch } = useGetComments(10);
  const createComment = useCreateComment();

  useEffect(() => {
    if (createComment.isSuccess) {
      refetch();
    }
  }, [createComment.isSuccess, refetch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.comment.trim()) {
      newErrors.comment = 'Comment is required';
    }
    if (formData.comment.length > 500) {
      newErrors.comment = 'Comment must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const commentText = `${formData.comment}${formData.phone ? `\nPhone: ${formData.phone}` : ''}${formData.email ? `\nEmail: ${formData.email}` : ''}`;

      await createComment.mutateAsync({
        userName: formData.name,
        comment: commentText,
      });

      setIsSuccess(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        comment: '',
      });

      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Comment submission error:', error);
      setErrors({ submit: 'Failed to submit comment. Please try again.' });
    }
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section id="comments" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Customer Feedback
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Share your experience with us or read what others have to say.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Comment Form */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  Leave a Comment
                </h3>
              </div>

              {isSuccess ? (
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
                  <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="h-8 w-8 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">
                    Thank You!
                  </h4>
                  <p className="text-muted-foreground">
                    Your feedback has been submitted successfully.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-foreground">
                      Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`mt-2 ${errors.name ? 'border-destructive' : ''}`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-destructive text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-foreground">
                      Phone (Optional)
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2"
                      placeholder="Your contact number"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground">
                      Email (Optional)
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="comment" className="text-foreground">
                      Comment *
                    </Label>
                    <Textarea
                      id="comment"
                      name="comment"
                      value={formData.comment}
                      onChange={handleChange}
                      className={`mt-2 min-h-[120px] ${errors.comment ? 'border-destructive' : ''}`}
                      placeholder="Share your thoughts, feedback, or experience..."
                      maxLength={500}
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.comment ? (
                        <p className="text-destructive text-sm">{errors.comment}</p>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {formData.comment.length}/500 characters
                        </span>
                      )}
                    </div>
                  </div>

                  {errors.submit && (
                    <p className="text-destructive text-sm">{errors.submit}</p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={createComment.isPending}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {createComment.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Comment'
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Recent Comments */}
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Recent Comments
              </h3>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : comments && comments.length > 0 ? (
                <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                  {comments
                    .slice()
                    .reverse()
                    .map((comment, index) => (
                      <div
                        key={index}
                        className="bg-accent/30 rounded-lg p-4 border border-border"
                      >
                        <div className="flex items-start gap-3 mb-2">
                          <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <p className="font-semibold text-foreground truncate">
                                {comment.userName}
                              </p>
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {formatDate(comment.timestamp)}
                              </span>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-line">
                              {comment.comment}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">
                    No comments yet. Be the first to share your feedback!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
