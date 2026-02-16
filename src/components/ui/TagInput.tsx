import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { X } from 'lucide-react';

interface TagInputProps {
    tags: string[];
    onAdd: (tag: string) => void;
    onRemove: (tag: string) => void;
    placeholder?: string;
    maxTags?: number;
}

export function TagInput({ tags, onAdd, onRemove, placeholder = "Type and press Enter", maxTags }: TagInputProps) {
    const [input, setInput] = useState('');

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && input.trim()) {
            e.preventDefault();
            const trimmedInput = input.trim();

            if (!tags.includes(trimmedInput)) {
                if (!maxTags || tags.length < maxTags) {
                    onAdd(trimmedInput);
                    setInput('');
                }
            } else {
                setInput('');
            }
        }
    };

    return (
        <div className="space-y-2">
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className="w-full p-2 border rounded text-sm bg-background"
            />

            {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium border border-gray-200"
                        >
                            {tag}
                            <button
                                onClick={() => onRemove(tag)}
                                className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                                type="button"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}
