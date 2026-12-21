// Edit the text and links here. Use an empty URL for a pending link.
const portfolio = {
 name:'Vansh Gupta', initials:'VG', role:'DevOps / Platform Engineer',
 status:'Open to opportunities', location:'Gurugram, India', years:'2+ years',
 intro:'I keep payment systems running by automating Linux workflows and troubleshooting Kubernetes deployments.',
 links:{Resume:'resume.pdf',GitHub:'https://github.com/Vansh-123',LinkedIn:'https://www.linkedin.com/in/gupta-vansh/',Email:'mailto:2002vanshgupta@gmail.com'},
 nav:{pipeline:'Pipeline', skills:'Skills',projects:'Projects',incidents:'Incidents',experience:'Experience',contact:'Contact'},
 terminal:{title:'vansh@portfolio: ~',command:'whoami',answer:'Vansh Gupta  /  DevOps',second:'cat stack.yaml',lines:[['platform','AWS · EKS · Kubernetes'],['delivery','GitHub Actions · Docker'],['monitoring','Prometheus · Kibana']]},
 titles:['Delivery pipeline','Technical skills','Selected projects','Production incidents','Experience','Credentials & publication','Let’s connect.'],
 pipelineNote:'Personal EKS project · Select a stage to see how code becomes a running workload.',
 stageLabels:['How it works','What to verify'],
 stages:[
 ['Commit','git','Identify the source revision','Source control',
 'A Git commit records the application changes. GitHub Actions uses a checked-out revision as the input to the CI job.',
 'The runner checks out the code for the selected revision. Committing a change and starting a workflow are separate events.',
 'Compare the commit SHA shown in the workflow run with the revision intended for release.',
 ['Git','GitHub Actions']],
 ['Test','test','Run automated tests','Continuous integration',
 'I configured GitHub Actions to run the application tests. This stage checks application behavior before packaging the code into a container image.',
 'The runner sets up the test environment and executes the test command against the checked-out source.',
 'Check the test results and exit status. A setup error can stop the job before any tests run.',
 ['GitHub Actions']],
 ['Build','box','Build the container image','Continuous integration',
 'I used a multi-stage Docker build in GitHub Actions to package the application and its runtime dependencies.',
 'A build stage prepares the application. The final stage copies the required artifacts into the runtime image, leaving build tools behind.',
 'Check the final stage and the image tag. A successful local build does not confirm that the image is available to EKS.',
 ['Docker','GitHub Actions']],
 ['Publish','cloud','Push the image to Amazon ECR','Image registry',
 'I configured GitHub Actions to publish the Docker image to Amazon Elastic Container Registry (ECR).',
 'The workflow authenticates to ECR and pushes the tagged image to the target repository. The image is now available for deployment.',
 'Confirm the AWS region, repository and image digest in ECR. Check that the deployment references the intended image.',
 ['Amazon ECR','Docker','GitHub Actions']],
 ['Deploy to EKS','kube','Deploy the release with Helm','Kubernetes deployment',
 'I deployed the application to Amazon EKS using Helm and environment-specific values. I configured Kubernetes Services, Ingress, health probes and resource limits.',
 'Helm renders the Kubernetes resources using the selected values. The Deployment manages the replicas, and the nodes pull the referenced image from ECR.',
 'Confirm the cluster and namespace, then compare the running image with the published version. Check rollout status and the number of ready replicas.',
 ['Amazon EKS','Helm','Kubernetes']],
 ['Monitor','pulse','Check workload health','Post-deployment checks',
 'I configured Kubernetes health probes for the EKS workload. These checks help determine whether a pod can serve traffic and whether a container needs to restart.',
 'A failed readiness probe removes the pod from normal Service traffic. Repeated liveness failures can trigger a container restart.',
 'Review readiness, restart counts and pod events. If the pods are ready but requests fail, check Service endpoints and Ingress routing.',
 ['Kubernetes','Health probes','Ingress']]
 ],
 infrastructure:['AWS infrastructure','I used Terraform to provision the VPC, subnets, IAM roles, EKS cluster and ECR repository. These resources support the pipeline across releases.'],
 skills:[
 ['Cloud','cloud','AWS · EC2 · S3 · VPC · IAM · ECR · Terraform'],
 ['Containers','box','Docker · Compose · Kubernetes · EKS · Helm'],
 ['CI/CD','git','Git · GitHub Actions · Jenkins (labs)'],
 ['Observability','pulse','Observe · Prometheus · Kibana · Grafana'],
 ['Scripting','terminal','Bash · Python · cron'],
 ['Databases','db','Oracle SQL · MongoDB · Redis']
 ],
 projectLabels:{private:'Private repository',expand:'Engineering details',example:'Example',stack:'Technology stack'},
 projects:[
 {name:'LogAI',subtitle:'AI-powered log analyzer CLI',duration:'2 months',icon:'terminal',repo:'',private:true,
 problem:'A single failure can produce hundreds of slightly different messages. Request IDs and changing paths make it hard to see which errors share a cause.',
 flow:['Log files','Parse','Group','LLM','Report'],
 decisions:'I normalize variable values before grouping errors. The model receives grouped failures and produces one consolidated root cause analysis (RCA) for review.',
 result:'Engineers can skim a terminal summary, export JSON, share an interactive HTML report or explore the findings in Streamlit.',
 stack:['Python','Click','Streamlit','Groq','Ollama'],
 details:[
 ['Detect and parse input','The CLI detects JSON, Apache and Nginx access logs, syslog and plain text. It keeps multiline stack traces together and extracts severity, timestamps, request IDs and exception names when available.'],
 ['Group recurring failures','I normalize IDs, UUIDs, IP addresses and paths to build comparable error patterns. This groups messages that differ only in request-specific values before analysis.'],
 ['Choose an inference provider','The analyzer supports Groq with Llama 3.3 70B, OpenAI-compatible APIs and local Ollama. I added retries for transient failures, concurrency controls for parallel requests and response caching for repeated analysis.'],
 ['Review the diagnosis','The RCA is a suggested explanation. An engineer can compare it with the grouped errors in the report before taking action.']
 ],
 example:'Two database timeouts with different request IDs can share one pattern. An authentication error stays in a separate group. Both groups appear in the same RCA.'},
 {name:'Abhikarma',subtitle:'Learning platform backend',icon:'book',repo:'https://github.com/Vansh-123/ABHIKARMA--An-Online-Edtech-Plateform-Integrating-with-AI',
 problem:'Instructors need to manage courses, while students need access to their purchases. A failed payment or retry complicates that access decision.',
 flow:['Client','Express','JWT / RBAC',['Redis cache','Razorpay']],
 decisions:'I separated authentication, role permissions and payment verification in the REST API. I cached frequent reads in Redis and added retry handling for failed transactions.',
 result:'The backend supports role-protected course management and verified purchases, with a retry path for failed payments.',
 stack:['Node.js','Express','Redis','Razorpay','Docker'],
 details:[
 ['Separate identity from permissions','I used password hashing and JWT authentication to establish identity. Role-based access control (RBAC) determines whether the caller can perform an instructor or student action.'],
 ['Handle repeated course reads','I used Redis to cache frequently requested data so repeated reads could avoid another database query. The cache serves read traffic, while payment verification handles purchase status.'],
 ['Verify payment outcomes','I integrated Razorpay transaction verification and retry handling. A retry starts another payment attempt. The backend still needs a verified transaction to treat a purchase as successful.']
 ],
 example:'A student can sign in and browse a course without having paid for it. If checkout fails, the student can retry. The payment check determines the purchase outcome independently of login.'}
 ],
 cases:[
 ['Kubernetes restart loop','Pods repeatedly restarted on Amazon EKS.','I compared pod events, previous container logs and memory usage, then checked termination reasons for OOMKilled.','',''],
 ['Payment API connectivity','Requests to an external payment API failed.','I investigated a suspected DNS issue and traced the failure to the vendor’s network boundary.','A vendor firewall blocked the connection.','']
 ],
 experience:{
  company:'Accenture', dates:'Jul 2024 – Present', role:'Associate Software Engineer',
  area:'Production support & automation · Payments',
  responsibilities:[
   ['kube','Kubernetes deployments','Updated Helm values and deployment manifests on Amazon EKS, scaled replicas and checked that new pods became ready after each rollout.'],
   ['cloud','Workload troubleshooting','Compared pod events, container logs and memory usage to investigate restart loops. Checked Services and Ingress when running pods received no traffic.'],
   ['pulse','Payment API monitoring','Configured Observe alerts for errors and slow requests. Used request traces to isolate failing services. In one incident, I narrowed a suspected DNS issue down to a vendor firewall.'],
   ['db','Settlement investigations','Matched inbound file arrivals and queue status with Oracle processing records and Kibana logs to pinpoint where settlement jobs stalled.'],
   ['terminal','File transfer alerts','Built a shell script that alerts operations when transfers go on hold, suppresses repeat notifications and flags inbound files delayed by more than 30 minutes.'],
   ['report','Weekly reporting','Automated chargeback reporting with shell scripts and cron. Each run calculates the reporting period, generates CSV files and emails them to operations.']
  ]
 },
 education:'B.Tech in Computer Science and Engineering · GL Bajaj Institute of Technology and Management · 2020–2024',
 credentials:[['Certification','Databricks Certified Generative AI Engineer Associate','Databricks','https://credentials.databricks.com/1d9b8382-6ad2-43aa-9dca-3f152863c5a3#acc.bVMlhi6H'],['Publication','Online EdTech Platform with AI Doubt Assistance','IEEE · ICDT 2024','https://doi.org/10.1109/ICDT61202.2024.10489310']],
 contact:'I’m interested in DevOps, platform engineering and site reliability roles.',
 labels:{pending:'Pending confirmation',repo:'Repository',fields:['Problem','My decisions','Result'],caseFields:['Symptom','Investigation','Root cause','Fix'],light:'Switch to light mode',dark:'Switch to dark mode',menu:'Navigation menu',pause:'Pause animation',play:'Play animation',top:'Back to top',diagram:'Architecture',verify:'Verify credential',paper:'Read paper'}
};
