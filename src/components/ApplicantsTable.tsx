import { useState } from 'react';import { Edit, Trash2, MoreHorizontal, Download, Check, X, Eye, Clock, Search, User, Users, Phone, MapPin,Wrench, LanguagesIcon, FileCheckIcon, Languages } from 'lucide-react';
import axios, { AxiosError } from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/api';
import { useToast } from '@/components/ui/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Applicant {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  gender: string;
  status: string;
  createdAt: string;
  resume?: string | null;
  phone_number?: string;
  house_number?: string;
  town?: string;
  postcode?: string;
  skills?: string[];
  language?: string[];
  dspi_certificate?: boolean;
}

interface ApplicantsTableProps {
  applicants: Applicant[];
  onUpdate: () => void;
}

interface ApiErrorResponse {
  error: string;
}
const STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pending', icon: Clock, color: 'bg-yellow-100 text-yellow-800' },
  { value: 'REVIEWED', label: 'Reviewed', icon: Eye, color: 'bg-blue-100 text-blue-800' },
  { value: 'APPROVED', label: 'Approved', icon: Check, color: 'bg-green-100 text-green-800' },
  { value: 'REJECTED', label: 'Rejected', icon: X, color: 'bg-red-100 text-red-800' },
];

export default function ApplicantsTable({ applicants, onUpdate }: ApplicantsTableProps) {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  // Filter applicants based on search term
  const filteredApplicants = applicants.filter(applicant => {
    const searchLower = searchTerm.toLowerCase();
    return (
      applicant.first_name.toLowerCase().includes(searchLower) ||
      applicant.last_name.toLowerCase().includes(searchLower) ||
      applicant.email.toLowerCase().includes(searchLower)
    );
  });

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this applicant?')) return;
    try {
      await api.delete(id.toString());
      toast({
        title: 'Success',
        description: 'Applicant deleted successfully',
      });
      onUpdate();
    } catch (error: unknown) {
      if (axios.isAxiosError<ApiErrorResponse>(error)) {
        toast({
          title: 'Error',
          description: error.response?.data?.error || 'Failed to delete applicant',
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to delete applicant',
          variant: 'destructive',
        });
      }
    }
  };

  const handleStatusChange = async (applicantId: number, newStatus: string) => {
    setUpdatingStatus(applicantId);
    
    try {
      await applicantsAPI.update(applicantId.toString(), { status: newStatus });
      toast({
        title: 'Success',
        description: `Status updated to ${newStatus.toLowerCase()}`,
      });
      onUpdate();
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to update status',
        variant: 'destructive',
      });
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleDownloadResume = async (applicant: Applicant) => {
    if (!applicant.resume) {
      toast({
        title: 'Error',
        description: 'No resume available for this applicant',
        variant: 'destructive',
      });
      return;
    }
  
    try {
      const resumeUrl = `${import.meta.env.VITE_API_URL}/uploads/${applicant.resume}`;
      const a = document.createElement('a');
      a.href = resumeUrl;
      a.download = applicant.resume;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      toast({
        title: 'Success',
        description: 'Resume downloaded successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.error || 'Failed to download resume',
        variant: 'destructive',
      });
    }
  };



  const handleViewDetails = (applicant: Applicant) => {
    setSelectedApplicant(applicant);
    setShowDetailsModal(true);
  };

  
  const getStatusColor = (status: string) => {
    const statusOption = STATUS_OPTIONS.find(opt => opt.value === status);
    return statusOption ? statusOption.color : 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status: string) => {
    const statusOption = STATUS_OPTIONS.find(opt => opt.value === status);
    return statusOption ? statusOption.icon : Clock;
  };

  return (
    <>
      {/* Search Bar */}
      <div className="m-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
              onClick={() => setSearchTerm('')}
            >
              ×
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Showing {filteredApplicants.length} of {applicants.length} applicants
        </p>
      </div>

      {/* Applicants Table */}
      {filteredApplicants.length === 0 ? (
        <div className="flex flex-col justify-center items-center py-12">
          <Users className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-medium">No applicants found</p>
          <p className="text-sm text-muted-foreground mt-1">
            {searchTerm ? 'Try adjusting your search terms' : 'No applicants match your criteria'}
          </p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Gender</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Resume</TableHead>
              <TableHead>Date Applied</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredApplicants.map((applicant) => {
            const StatusIcon = getStatusIcon(applicant.status);
            return (
              <TableRow key={applicant.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleViewDetails(applicant)}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{applicant.first_name} {applicant.last_name}</div>
                      {applicant.skills && applicant.skills.length > 0 && (
                        <div className="text-xs text-muted-foreground">
                          Skills: {applicant.skills.slice(0, 2).join(', ')}
                          {applicant.skills.length > 2 && ` +${applicant.skills.length - 2}`}
                        </div>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{applicant.email}</TableCell>
                <TableCell>
                  {applicant.phone_number ? (
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      {applicant.phone_number}
                    </div>
                  ) : (
                    <span className="text-muted-foreground">Not provided</span>
                  )}
                </TableCell>
                <TableCell>
                  {applicant.town ? (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="truncate max-w-[120px]">
                        {applicant.town}{applicant.postcode && `, ${applicant.postcode}`}
                      </span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">Not provided</span>
                  )}
                </TableCell>
                <TableCell className="capitalize">{applicant.gender}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="outline"
                        size="sm"
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(applicant.status)} border-0 hover:opacity-80`}
                        disabled={updatingStatus === applicant.id}
                      >
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {applicant.status}
                        {updatingStatus === applicant.id && '...'}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
                      {STATUS_OPTIONS.map((statusOption) => {
                        const OptionIcon = statusOption.icon;
                        return (
                          <DropdownMenuItem
                            key={statusOption.value}
                            onClick={() => handleStatusChange(applicant.id, statusOption.value)}
                            disabled={applicant.status === statusOption.value}
                            className="flex items-center gap-2"
                          >
                            <OptionIcon className="h-4 w-4" />
                            {statusOption.label}
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  {applicant.resume ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadResume(applicant)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  ) : (
                    <span className="text-muted-foreground">No resume</span>
                  )}
                </TableCell>
                <TableCell>
                  {new Date(applicant.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            <Check className="mr-2 h-4 w-4" />
                            Change Status
                          </DropdownMenuItem>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {STATUS_OPTIONS.map((statusOption) => {
                            const OptionIcon = statusOption.icon;
                            return (
                              <DropdownMenuItem
                                key={statusOption.value}
                                onClick={() => handleStatusChange(applicant.id, statusOption.value)}
                                disabled={applicant.status === statusOption.value}
                                className="flex items-center gap-2"
                              >
                                <OptionIcon className="h-4 w-4" />
                                {statusOption.label}
                              </DropdownMenuItem>
                            );
                          })}
                        </DropdownMenuContent>
                      </DropdownMenu>
                      {applicant.resume && (
                        <DropdownMenuItem onClick={() => handleDownloadResume(applicant)}>
                          <Download className="mr-2 h-4 w-4" />
                          Download Resume
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => handleDelete(applicant.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
          </TableBody>
        </Table>
      )}

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Applicant Details</DialogTitle>
            <DialogDescription>
              Complete information for {selectedApplicant?.first_name} {selectedApplicant?.last_name}
            </DialogDescription>
          </DialogHeader>
          
          {selectedApplicant && (
            <div className="grid gap-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <p className="font-medium">{selectedApplicant.first_name} {selectedApplicant.last_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <p>{selectedApplicant.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Phone</label>
                    <p>{selectedApplicant.phone_number || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Gender</label>
                    <p className="capitalize">{selectedApplicant.gender}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Address Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Address Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">House Number</label>
                      <p>{selectedApplicant.house_number || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Town/City</label>
                      <p>{selectedApplicant.town || 'Not provided'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Postcode</label>
                      <p>{selectedApplicant.postcode || 'Not provided'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Skills & Languages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wrench className="h-5 w-5" />
                      Skills
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedApplicant.skills && selectedApplicant.skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedApplicant.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No skills listed</p>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Languages className="h-5 w-5" />
                      Languages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedApplicant.language && selectedApplicant.language.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedApplicant.language.map((lang, index) => (
                          <Badge key={index} variant="outline">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No languages listed</p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileCheckIcon className="h-5 w-5" />
                    Additional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">DSPI Certificate</label>
                    <p>
                      <Badge variant={selectedApplicant.dspi_certificate ? "default" : "secondary"}>
                        {selectedApplicant.dspi_certificate ? 'Yes' : 'No'}
                      </Badge>
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Resume</label>
                    <p>
                      {selectedApplicant.resume ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadResume(selectedApplicant)}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download Resume
                        </Button>
                      ) : (
                        <span className="text-muted-foreground">No resume available</span>
                      )}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Application Date</label>
                    <p>{new Date(selectedApplicant.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Status</label>
                    <div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedApplicant.status)}`}>
                        {selectedApplicant.status}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit form would go here */}
    </>
  );
}