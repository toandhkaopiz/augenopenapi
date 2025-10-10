import React, {useState} from 'react';

import guidesData from '../src/data/guides-data.json';

// --- TYPE DEFINITIONS ---
// StepType defines the possible kinds of content blocks.
type StepType = 'text' | 'image' | 'code';

// The Step interface now includes all possible fields.
interface Step {
    type: StepType;
    content: string;
    alt?: string;
    caption?: string;
    language?: string;
}

interface Guide {
    id: string;
    title: string;
    imageUrl?: string;
    imageAlt?: string;
    imageCaption?: string;
    steps: Step[];
}

interface Recipe {
    id: string;
    title: string;
    imageUrl?: string;
    imageAlt?: string;
    imageCaption?: string;
    steps: Step[];
}


const StepContent = ({step}: { step: Step }) => {
    switch (step.type) {
        case 'image':
            return (
                <div className="my-2">
                    <img src={step.content} alt={step.alt || ''} className="w-full object-cover rounded-md mb-1"/>
                    {step.caption && <p className="text-sm text-gray-500 italic text-center">{step.caption}</p>}
                </div>
            );
        case 'code':
            return (
                <pre className="bg-gray-800 text-white p-3 rounded-md my-2 overflow-x-auto text-sm">
                    <code>{step.content}</code>
                </pre>
            );
        case 'text':
        default:
            return <p>{step.content}</p>;
    }
};


const ConfirmationModal = ({message, onConfirm, onCancel}) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm">
            <p className="text-lg mb-4 text-gray-800">{message}</p>
            <div className="flex justify-end space-x-4">
                <button onClick={onCancel}
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">Cancel
                </button>
                <button onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">Confirm
                    Delete
                </button>
            </div>
        </div>
    </div>
);

const GuideCard = ({guide, onEdit, onDelete}) => (
    <div
        className="bg-white shadow-md rounded-lg p-6 border border-gray-200 h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
        {guide.imageUrl && (
            <div className="mb-4">
                <img src={guide.imageUrl} alt={guide.imageAlt || guide.title}
                     className="w-full h-48 object-cover rounded-md mb-2"/>
                {guide.imageCaption && <p className="text-sm text-gray-500 italic text-center">{guide.imageCaption}</p>}
            </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-4">{guide.title}</h3>
        <ol className="list-decimal space-y-4 pl-5 text-gray-700 flex-grow">
            {guide.steps.map((step, index) => <li key={index}><StepContent step={step}/></li>)}
        </ol>
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
            <button onClick={onEdit}
                    className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">Edit
            </button>
            <button onClick={onDelete}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors">Delete
            </button>
        </div>
    </div>
);

const RecipeCard = ({recipe, onEdit, onDelete}) => (
    <div
        className="bg-white shadow-md rounded-lg p-6 border border-gray-200 h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
        {recipe.imageUrl && (
            <div className="mb-4">
                <img src={recipe.imageUrl} alt={recipe.imageAlt || recipe.title}
                     className="w-full h-48 object-cover rounded-md mb-2"/>
                {recipe.imageCaption &&
                    <p className="text-sm text-gray-500 italic text-center">{recipe.imageCaption}</p>}
            </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{recipe.title}</h3>
        <div className="space-y-4 text-gray-700 flex-grow">
            {recipe.steps.map((step, index) => <div key={index}><StepContent step={step}/></div>)}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
            <button onClick={onEdit}
                    className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors">Edit
            </button>
            <button onClick={onDelete}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors">Delete
            </button>
        </div>
    </div>
);


const ItemForm = ({item, type, onSubmit, onCancel}) => {
    const isEditing = !!item;
    const [formData, setFormData] = useState({
        title: item?.title || '',
        imageUrl: item?.imageUrl || '',
        imageAlt: item?.imageAlt || '',
        imageCaption: item?.imageCaption || '',
        steps: item?.steps || []
    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    const addStep = () => {
        // Add a new default step of type 'text'
        setFormData(prev => ({...prev, steps: [...prev.steps, {type: 'text', content: ''}]}));
    };

    const updateStep = (index, field, value) => {
        // A flexible function to update any property of a specific step
        setFormData(prev => ({
            ...prev,
            steps: prev.steps.map((step, i) => i === index ? {...step, [field]: value} : step)
        }));
    };

    const removeStep = (index) => {
        setFormData(prev => ({...prev, steps: prev.steps.filter((_, i) => i !== index)}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const finalData = {...formData, steps: formData.steps.filter(step => step.content.trim() !== '')};
        onSubmit(finalData);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{isEditing ? `Edit ${type}` : `Create New ${type}`}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Common metadata fields */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input name="title" value={formData.title} onChange={handleChange}
                           className="w-full p-2 border border-gray-300 rounded-md" required/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                    <input name="imageUrl" type="url" value={formData.imageUrl} onChange={handleChange}
                           className="w-full p-2 border border-gray-300 rounded-md" placeholder="https://..."/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image Alt Text</label>
                    <input name="imageAlt" value={formData.imageAlt} onChange={handleChange}
                           className="w-full p-2 border border-gray-300 rounded-md"/>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image Caption</label>
                    <input name="imageCaption" value={formData.imageCaption} onChange={handleChange}
                           className="w-full p-2 border border-gray-300 rounded-md"/>
                </div>

                {/* Dynamic Steps Editor */}
                <div className="border-t pt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Steps</label>
                    <div className="space-y-4">
                        {formData.steps.map((step, index) => (
                            <div key={index} className="bg-gray-50 p-4 rounded-md border space-y-2">
                                <div className="flex justify-between items-center">
                                    <select value={step.type}
                                            onChange={(e) => updateStep(index, 'type', e.target.value as StepType)}
                                            className="p-2 border border-gray-300 rounded-md">
                                        <option value="text">Text</option>
                                        <option value="image">Image</option>
                                        <option value="code">Code</option>
                                    </select>
                                    <button type="button" onClick={() => removeStep(index)}
                                            className="px-3 py-2 text-red-600 hover:text-red-800 font-bold text-xl">&times;</button>
                                </div>

                                {step.type === 'text' && (
                                    <textarea value={step.content}
                                              onChange={(e) => updateStep(index, 'content', e.target.value)}
                                              className="w-full p-2 border border-gray-300 rounded-md" rows={3}
                                              placeholder="Enter text content..."/>
                                )}
                                {step.type === 'image' && (<div className="space-y-2">
                                    <input type="url" value={step.content}
                                           onChange={(e) => updateStep(index, 'content', e.target.value)}
                                           className="w-full p-2 border border-gray-300 rounded-md"
                                           placeholder="Image URL"/>
                                    <input value={step.alt || ''}
                                           onChange={(e) => updateStep(index, 'alt', e.target.value)}
                                           className="w-full p-2 border border-gray-300 rounded-md"
                                           placeholder="Alt Text"/>
                                    <input value={step.caption || ''}
                                           onChange={(e) => updateStep(index, 'caption', e.target.value)}
                                           className="w-full p-2 border border-gray-300 rounded-md"
                                           placeholder="Image Caption"/>
                                </div>)}
                                {step.type === 'code' && (<div className="space-y-2">
                                    <textarea value={step.content}
                                              onChange={(e) => updateStep(index, 'content', e.target.value)}
                                              className="w-full p-2 border border-gray-300 rounded-md font-mono"
                                              rows={6} placeholder="Enter code..."/>
                                    <select value={step.language || 'javascript'}
                                            onChange={(e) => updateStep(index, 'language', e.target.value)}
                                            className="w-full p-2 border border-gray-300 rounded-md">
                                        <option value="javascript">JavaScript</option>
                                        <option value="python">Python</option>
                                        <option value="java">Java</option>
                                        <option value="html">HTML</option>
                                        <option value="css">CSS</option>
                                    </select>
                                </div>)}
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={addStep}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-4">+ Add Step
                    </button>
                </div>

                <div className="flex space-x-4 pt-4 border-t">
                    <button type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">{isEditing ? 'Update' : 'Create'}</button>
                    <button type="button" onClick={onCancel}
                            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400">Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};


const GuidesPage = () => {
    const [guides, setGuides] = useState(guidesData.guides);
    const [recipes, setRecipes] = useState(guidesData.recipes);
    const [mode, setMode] = useState('view'); // 'view', 'create', 'edit'
    const [editingItem, setEditingItem] = useState(null); // { type: 'guide' | 'recipe', data: Guide | Recipe }
    const [showDeleteModal, setShowDeleteModal] = useState(null); // Stores { id, type } for deletion confirmation

    const handleCreateNew = (type) => {
        setEditingItem({type, data: null});
        setMode('create');
    };

    const handleEditItem = (item, type) => {
        setEditingItem({type, data: item});
        setMode('edit');
    };

    const handleCancel = () => {
        setEditingItem(null);
        setMode('view');
    };

    const handleDeleteRequest = (id, type) => {
        setShowDeleteModal({id, type});
    };

    const handleConfirmDelete = () => {
        if (!showDeleteModal) return;
        const {id, type} = showDeleteModal;

        if (type === 'guide') {
            setGuides(prev => prev.filter(g => g.id !== id));
        } else {
            setRecipes(prev => prev.filter(r => r.id !== id));
        }
        setShowDeleteModal(null);
    };

    const handleSubmit = (formData) => {
        if (mode === 'create') {
            const newItem = {...formData, id: `user-${Date.now()}`};
            if (editingItem.type === 'guide') {
                setGuides(prev => [...prev, newItem]);
            } else {
                setRecipes(prev => [...prev, newItem]);
            }
        } else if (mode === 'edit') {
            const updatedItem = {...editingItem.data, ...formData};
            if (editingItem.type === 'guide') {
                setGuides(prev => prev.map(g => g.id === updatedItem.id ? updatedItem : g));
            } else {
                setRecipes(prev => prev.map(r => r.id === updatedItem.id ? updatedItem : r));
            }
        }
        handleCancel();
    };

    const renderContent = () => {
        if (mode === 'create' || mode === 'edit') {
            return <ItemForm item={editingItem?.data} type={editingItem?.type} onSubmit={handleSubmit}
                             onCancel={handleCancel}/>;
        }

        return (
            <div className="space-y-16">
                <section>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Guides</h2>
                    {guides.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {guides.map(guide => (
                                <GuideCard key={guide.id} guide={guide} onEdit={() => handleEditItem(guide, 'guide')}
                                           onDelete={() => handleDeleteRequest(guide.id, 'guide')}/>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No guides available. Try adding one!</p>
                    )}
                </section>
                <section>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Recipes</h2>
                    {recipes.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {recipes.map(recipe => (
                                <RecipeCard key={recipe.id} recipe={recipe}
                                            onEdit={() => handleEditItem(recipe, 'recipe')}
                                            onDelete={() => handleDeleteRequest(recipe.id, 'recipe')}/>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">No recipes available. Try adding one!</p>
                    )}
                </section>
            </div>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {showDeleteModal && (
                <ConfirmationModal
                    message="Are you sure you want to delete this item? This action cannot be undone."
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setShowDeleteModal(null)}
                />
            )}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">Guides & Recipes for MCP Service</h1>
                        <p className="text-xl text-gray-600">Interactive tutorials and code examples for Multi-Currency
                            Pricing.</p>
                    </div>
                    {mode === 'view' && (
                        <div className="flex space-x-2 mt-4 md:mt-0">
                            <button onClick={() => handleCreateNew('guide')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors whitespace-nowrap">+
                                Add Guide
                            </button>
                            <button onClick={() => handleCreateNew('recipe')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors whitespace-nowrap">+
                                Add Recipe
                            </button>
                        </div>
                    )}
                </header>
                <main>
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default GuidesPage;
