import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const DocumentUpload = ({ applicationId, onUploadComplete }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const requiredDocuments = [
    { id: 'aadhar', name: 'Aadhar Card', required: true, uploaded: false },
    { id: 'land_records', name: 'Land Records', required: true, uploaded: false },
    { id: 'crop_damage', name: 'Crop Damage Photos', required: true, uploaded: false },
    { id: 'bank_passbook', name: 'Bank Passbook', required: true, uploaded: false },
    { id: 'income_certificate', name: 'Income Certificate', required: false, uploaded: false }
  ];

  const handleFileUpload = async (files, documentType) => {
    setIsUploading(true);
    
    // Mock upload simulation
    setTimeout(() => {
      const newFiles = Array.from(files)?.map(file => ({
        id: Date.now() + Math.random(),
        name: file?.name,
        size: file?.size,
        type: documentType,
        uploadedAt: new Date()?.toLocaleString(),
        status: 'uploaded'
      }));
      
      setUploadedFiles(prev => [...prev, ...newFiles]);
      setIsUploading(false);
      
      if (onUploadComplete) {
        onUploadComplete(newFiles);
      }
    }, 2000);
  };

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFileUpload(e?.dataTransfer?.files, 'general');
    }
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev?.filter(file => file?.id !== fileId));
  };

  const getFileIcon = (fileName) => {
    const extension = fileName?.split('.')?.pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return 'FileText';
      case 'jpg': case'jpeg': case'png':
        return 'Image';
      case 'doc': case'docx':
        return 'FileText';
      default:
        return 'File';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural-sm">
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="Upload" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              Document Upload
            </h3>
            <p className="text-sm text-muted-foreground">
              Upload required documents for relief application
            </p>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-4">
        {/* Required Documents Checklist */}
        <div>
          <h4 className="font-heading font-medium text-foreground mb-3 text-sm">
            Required Documents
          </h4>
          <div className="space-y-2">
            {requiredDocuments?.map((doc) => {
              const isUploaded = uploadedFiles?.some(file => file?.type === doc?.id);
              return (
                <div
                  key={doc?.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    isUploaded
                      ? 'bg-success/5 border-success/20'
                      : doc?.required
                      ? 'bg-orange/5 border-orange/20' :'bg-muted/30 border-border'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      isUploaded
                        ? 'bg-success border-success' :'border-muted-foreground'
                    }`}>
                      {isUploaded && <Icon name="Check" size={10} color="white" />}
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">
                        {doc?.name}
                      </span>
                      {doc?.required && !isUploaded && (
                        <span className="ml-2 text-xs text-orange-600">Required</span>
                      )}
                    </div>
                  </div>
                  <Input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={(e) => handleFileUpload(e?.target?.files, doc?.id)}
                    className="hidden"
                    id={`upload-${doc?.id}`}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => document.getElementById(`upload-${doc?.id}`)?.click()}
                    disabled={isUploading}
                    iconName="Upload"
                    iconSize={14}
                  >
                    Upload
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Drag & Drop Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
            dragActive
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-3">
            <div className="p-3 bg-muted rounded-full">
              <Icon name="Upload" size={24} className="text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground mb-1">
                Drag and drop files here
              </p>
              <p className="text-xs text-muted-foreground">
                or click to browse (PDF, JPG, PNG, DOC - Max 5MB each)
              </p>
            </div>
            <Input
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={(e) => handleFileUpload(e?.target?.files, 'general')}
              className="hidden"
              id="general-upload"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => document.getElementById('general-upload')?.click()}
              disabled={isUploading}
            >
              Browse Files
            </Button>
          </div>
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles?.length > 0 && (
          <div>
            <h4 className="font-heading font-medium text-foreground mb-3 text-sm">
              Uploaded Files ({uploadedFiles?.length})
            </h4>
            <div className="space-y-2">
              {uploadedFiles?.map((file) => (
                <div
                  key={file?.id}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded">
                      <Icon name={getFileIcon(file?.name)} size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {file?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(file?.size)} • Uploaded {file?.uploadedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                      Uploaded
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFile(file?.id)}
                      className="text-error hover:text-error"
                    >
                      <Icon name="Trash2" size={14} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upload Progress */}
        {isUploading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="animate-spin">
                <Icon name="Loader2" size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-800">
                  Uploading documents...
                </p>
                <p className="text-xs text-blue-600">
                  Please wait while we process your files
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="text-xs text-muted-foreground">
            {uploadedFiles?.length} files uploaded
          </div>
          <Button
            variant="default"
            disabled={uploadedFiles?.length === 0 || isUploading}
            iconName="Send"
            iconSize={14}
          >
            Submit Application
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DocumentUpload;