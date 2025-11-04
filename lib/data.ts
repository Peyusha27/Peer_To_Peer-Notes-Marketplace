// Static data for notes marketplace - Engineering Focus

export interface Note {
  id: string;
  title: string;
  subject: string;
  uploader: {
    name: string;
    avatar: string;
    rating: number;
  };
  price: number; // 0 for free
  rating: number;
  downloads: number;
  tags: string[];
  preview: string;
  previewContent?: string; // Static preview content
  pdfData?: string; // Base64 encoded PDF data for preview
  fileUrl: string;
  description: string;
  uploadDate: string;
  reviews: Review[];
}

export interface Review {
  id: string;
  reviewer: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export const SUBJECTS = [
  "Computer Science & Engineering",
  "Mechanical Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Electronics & Communication",
  "Chemical Engineering",
  "Aerospace Engineering",
  "Information Technology",
  "Automobile Engineering",
  "Biotechnology Engineering",
];

export const sampleNotes: Note[] = [
  {
    id: "1",
    title: "Data Structures & Algorithms - Complete Guide",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Arjun Mehta",
      avatar: "AM",
      rating: 4.9,
    },
    price: 499,
    rating: 4.9,
    downloads: 3456,
    tags: ["DSA", "Arrays", "Trees", "Graphs", "Sorting", "Dynamic Programming"],
    preview: "/previews/dsa.pdf",
    previewContent: `# Data Structures & Algorithms

## Chapter 1: Arrays and Strings

### Time Complexity Analysis
• Access: O(1)
• Search: O(n)
• Insertion: O(n)
• Deletion: O(n)

### Two Pointer Technique
\`\`\`cpp
// Two Sum Problem
vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for(int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if(seen.count(complement)) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}
\`\`\`

## Chapter 2: Linked Lists
• Singly Linked List
• Doubly Linked List
• Circular Linked List

### Reverse a Linked List
\`\`\`python
def reverseList(head):
    prev = None
    current = head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    return prev
\`\`\`

## Chapter 3: Trees
• Binary Trees
• Binary Search Trees
• AVL Trees
• Red-Black Trees

### Tree Traversals
• Inorder: Left → Root → Right
• Preorder: Root → Left → Right
• Postorder: Left → Right → Root`,
    fileUrl: "/files/dsa-complete.pdf",
    description:
      "Comprehensive DSA notes with implementations in C++, Python, and Java. Covers arrays, linked lists, stacks, queues, trees, graphs, sorting algorithms, dynamic programming, and more. Perfect for placements and competitive programming.",
    uploadDate: "2024-10-20",
    reviews: [
      {
        id: "r1",
        reviewer: "Neha Gupta",
        avatar: "NG",
        rating: 5,
        comment: "Best DSA notes for placement preparation! Got placed at Google.",
        date: "2024-10-28",
      },
      {
        id: "r2",
        reviewer: "Vikram Reddy",
        avatar: "VR",
        rating: 5,
        comment: "Crystal clear explanations with excellent code examples.",
        date: "2024-10-25",
      },
    ],
  },
  {
    id: "2",
    title: "Thermodynamics & Heat Transfer",
    subject: "Mechanical Engineering",
    uploader: {
      name: "Dr. Rajesh Kumar",
      avatar: "RK",
      rating: 4.8,
    },
    price: 399,
    rating: 4.8,
    downloads: 2134,
    tags: ["Thermodynamics", "Heat Transfer", "Laws", "Entropy", "GATE"],
    preview: "/previews/thermo.pdf",
    previewContent: `# Thermodynamics & Heat Transfer

## Chapter 1: Laws of Thermodynamics

### First Law (Energy Conservation)
ΔU = Q - W

Where:
• ΔU = Change in internal energy
• Q = Heat added to system
• W = Work done by system

### Second Law
Heat cannot spontaneously flow from cold to hot body.
ΔS_universe ≥ 0

### Carnot Efficiency
η = 1 - (T_c/T_h)

**Example:**
T_h = 600K, T_c = 300K
η = 1 - (300/600) = 0.5 = 50%

## Chapter 2: Heat Transfer Modes

### Conduction
Q = -kA(dT/dx)
Fourier's Law

### Convection
Q = hA(T_s - T_∞)
Newton's Law of Cooling

### Radiation
Q = εσA(T₁⁴ - T₂⁴)
Stefan-Boltzmann Law

## Chapter 3: Thermodynamic Cycles
• Otto Cycle (Petrol Engine)
• Diesel Cycle
• Rankine Cycle (Steam Power)
• Brayton Cycle (Gas Turbine)`,
    fileUrl: "/files/thermodynamics.pdf",
    description:
      "Complete thermodynamics and heat transfer notes for mechanical engineering students. Covers all laws, cycles, heat transfer modes, and applications. Includes GATE-level problems and solutions.",
    uploadDate: "2024-10-18",
    reviews: [
      {
        id: "r3",
        reviewer: "Priya Sharma",
        avatar: "PS",
        rating: 5,
        comment: "Excellent notes for GATE preparation. Very detailed!",
        date: "2024-10-26",
      },
      {
        id: "r4",
        reviewer: "Amit Singh",
        avatar: "AS",
        rating: 4,
        comment: "Good coverage of all topics. Helpful diagrams.",
        date: "2024-10-22",
      },
    ],
  },
  {
    id: "3",
    title: "Digital Electronics & Logic Design",
    subject: "Electronics & Communication",
    uploader: {
      name: "Kavya Iyer",
      avatar: "KI",
      rating: 4.9,
    },
    price: 0,
    rating: 4.7,
    downloads: 4521,
    tags: ["Digital", "Logic Gates", "Boolean Algebra", "Flip-Flops", "Counters"],
    preview: "/previews/digital-electronics.pdf",
    previewContent: `# Digital Electronics & Logic Design

## Chapter 1: Number Systems

### Binary, Octal, Decimal, Hexadecimal
• Binary: Base-2 (0, 1)
• Octal: Base-8 (0-7)
• Decimal: Base-10 (0-9)
• Hexadecimal: Base-16 (0-9, A-F)

### Conversions
Decimal 25 = Binary 11001
Binary 1010 = Decimal 10

## Chapter 2: Logic Gates

### Basic Gates
• AND: Y = A · B
• OR: Y = A + B
• NOT: Y = A'

### Universal Gates
• NAND: Y = (A · B)'
• NOR: Y = (A + B)'

### Exclusive Gates
• XOR: Y = A ⊕ B
• XNOR: Y = (A ⊕ B)'

## Chapter 3: Boolean Algebra

### Laws
• Commutative: A + B = B + A
• Associative: (A + B) + C = A + (B + C)
• Distributive: A(B + C) = AB + AC
• De Morgan's: (A + B)' = A' · B'

### Simplification Example
F = AB + AB' + A'B
F = A(B + B') + A'B
F = A + A'B
F = A + B

## Chapter 4: Flip-Flops
• SR Flip-Flop
• JK Flip-Flop
• D Flip-Flop
• T Flip-Flop`,
    fileUrl: "/files/digital-electronics.pdf",
    description:
      "Free comprehensive notes on digital electronics and logic design. Covers number systems, logic gates, Boolean algebra, combinational and sequential circuits, flip-flops, counters, and registers. Perfect for ECE students.",
    uploadDate: "2024-10-22",
    reviews: [
      {
        id: "r5",
        reviewer: "Rohan Joshi",
        avatar: "RJ",
        rating: 5,
        comment: "Amazing free resource! Helped me ace my digital electronics exam.",
        date: "2024-10-29",
      },
      {
        id: "r6",
        reviewer: "Divya Nair",
        avatar: "DN",
        rating: 4,
        comment: "Well-organized notes with clear diagrams.",
        date: "2024-10-27",
      },
    ],
  },
  {
    id: "4",
    title: "Machine Learning & AI for Engineers",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Aditya Verma",
      avatar: "AV",
      rating: 4.9,
    },
    price: 599,
    rating: 4.9,
    downloads: 2834,
    tags: ["ML", "AI", "Neural Networks", "Deep Learning", "Python"],
    preview: "/previews/ml.pdf",
    previewContent: `# Machine Learning & AI

## Chapter 1: Introduction

### Types of Machine Learning
**Supervised Learning:**
• Classification
• Regression

**Unsupervised Learning:**
• Clustering
• Dimensionality Reduction

**Reinforcement Learning:**
• Q-Learning
• Policy Gradient

## Chapter 2: Linear Regression

### Model
y = θ₀ + θ₁x₁ + θ₂x₂ + ... + θₙxₙ

### Cost Function (MSE)
J(θ) = (1/2m) Σ(h_θ(x⁽ⁱ⁾) - y⁽ⁱ⁾)²

### Gradient Descent
θⱼ := θⱼ - α ∂J(θ)/∂θⱼ

\`\`\`python
from sklearn.linear_model import LinearRegression
import numpy as np

X = np.array([[1], [2], [3], [4]])
y = np.array([2, 4, 5, 4])

model = LinearRegression()
model.fit(X, y)
predictions = model.predict([[5]])
\`\`\`

## Chapter 3: Neural Networks

### Activation Functions
• Sigmoid: σ(z) = 1/(1 + e⁻ᶻ)
• ReLU: f(z) = max(0, z)
• Tanh: tanh(z)

### Backpropagation
Update weights using chain rule`,
    fileUrl: "/files/ml-fundamentals.pdf",
    description:
      "Comprehensive machine learning notes for engineering students. Covers supervised/unsupervised learning, neural networks, deep learning, and practical implementations with Python, scikit-learn, and TensorFlow.",
    uploadDate: "2024-10-15",
    reviews: [
      {
        id: "r7",
        reviewer: "Sanjay Kumar",
        avatar: "SK",
        rating: 5,
        comment: "Best ML notes! Practical examples are very helpful.",
        date: "2024-10-27",
      },
      {
        id: "r8",
        reviewer: "Pooja Reddy",
        avatar: "PR",
        rating: 5,
        comment: "Perfect for understanding ML from engineering perspective.",
        date: "2024-10-24",
      },
    ],
  },
  {
    id: "5",
    title: "Structural Analysis & Design",
    subject: "Civil Engineering",
    uploader: {
      name: "Prof. Suresh Menon",
      avatar: "SM",
      rating: 4.7,
    },
    price: 449,
    rating: 4.6,
    downloads: 1567,
    tags: ["Structures", "Beams", "Columns", "RCC", "Steel", "GATE"],
    preview: "/previews/structural.pdf",
    previewContent: `# Structural Analysis & Design

## Chapter 1: Fundamentals

### Types of Loads
• Dead Load (DL)
• Live Load (LL)
• Wind Load (WL)
• Seismic Load (EL)

### Support Reactions
**Fixed Support:**
• Resists horizontal force
• Resists vertical force
• Resists moment

**Hinged Support:**
• Resists horizontal force
• Resists vertical force

**Roller Support:**
• Resists vertical force only

## Chapter 2: Bending Moment & Shear Force

### Simply Supported Beam
For point load P at center:
• Max BM = PL/4
• Max SF = P/2

### Cantilever Beam
For point load P at free end:
• Max BM = PL
• Max SF = P

## Chapter 3: Design of RCC Beams

### Flexural Design
M_u = 0.87 f_y A_st d (1 - A_st f_y / b d f_ck)

Where:
• M_u = Ultimate moment
• f_y = Yield strength of steel
• A_st = Area of steel
• d = Effective depth
• b = Width of beam
• f_ck = Characteristic strength of concrete`,
    fileUrl: "/files/structural-analysis.pdf",
    description:
      "Complete structural analysis and design notes for civil engineering. Covers beams, columns, slabs, RCC design, steel structures, and GATE-level problems with IS code provisions.",
    uploadDate: "2024-10-12",
    reviews: [
      {
        id: "r9",
        reviewer: "Karthik Reddy",
        avatar: "KR",
        rating: 5,
        comment: "Excellent notes with IS code references. Very helpful!",
        date: "2024-10-25",
      },
      {
        id: "r10",
        reviewer: "Meera Shah",
        avatar: "MS",
        rating: 4,
        comment: "Good coverage of structural design concepts.",
        date: "2024-10-20",
      },
    ],
  },
  {
    id: "6",
    title: "Power Systems & Electrical Machines",
    subject: "Electrical Engineering",
    uploader: {
      name: "Dr. Ananya Bose",
      avatar: "AB",
      rating: 4.8,
    },
    price: 499,
    rating: 4.8,
    downloads: 1890,
    tags: ["Power Systems", "Transformers", "Motors", "Generators", "GATE"],
    preview: "/previews/power-systems.pdf",
    previewContent: `# Power Systems & Electrical Machines

## Chapter 1: Transformers

### Working Principle
Based on Faraday's law of electromagnetic induction

### EMF Equation
E = 4.44 f N Φ_m

Where:
• E = EMF induced
• f = Frequency
• N = Number of turns
• Φ_m = Maximum flux

### Transformer Ratios
V₁/V₂ = N₁/N₂ = I₂/I₁

## Chapter 2: Induction Motors

### Slip
s = (N_s - N_r) / N_s

Where:
• N_s = Synchronous speed
• N_r = Rotor speed

### Torque Equation
T = (3 / ω_s) × (sE₂² R₂) / (R₂² + (sX₂)²)

## Chapter 3: Synchronous Machines

### Synchronous Speed
N_s = 120f / P

Where:
• f = Frequency (Hz)
• P = Number of poles`,
    fileUrl: "/files/power-systems.pdf",
    description:
      "Comprehensive notes on power systems and electrical machines. Covers transformers, induction motors, synchronous machines, DC machines, and power system analysis. Perfect for EE students and GATE preparation.",
    uploadDate: "2024-10-10",
    reviews: [
      {
        id: "r11",
        reviewer: "Vishal Kumar",
        avatar: "VK",
        rating: 5,
        comment: "Best electrical machines notes! Clear derivations.",
        date: "2024-10-28",
      },
      {
        id: "r12",
        reviewer: "Sneha Gupta",
        avatar: "SG",
        rating: 4,
        comment: "Very helpful for GATE preparation.",
        date: "2024-10-23",
      },
    ],
  },
  {
    id: "7",
    title: "Database Management Systems - Complete Guide",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Rahul Khanna",
      avatar: "RK",
      rating: 4.8,
    },
    price: 0,
    rating: 4.7,
    downloads: 3892,
    tags: ["DBMS", "SQL", "Normalization", "Transactions", "Indexing"],
    preview: "/previews/dbms.pdf",
    previewContent: `# Database Management Systems

## Chapter 1: SQL Basics

### DDL Commands
\`\`\`sql
CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    branch VARCHAR(50),
    cgpa DECIMAL(3,2)
);

ALTER TABLE Students ADD email VARCHAR(100);
DROP TABLE Students;
\`\`\`

### DML Commands
\`\`\`sql
INSERT INTO Students VALUES (1, 'Rahul', 'CSE', 8.5);
UPDATE Students SET cgpa = 9.0 WHERE id = 1;
DELETE FROM Students WHERE cgpa < 6.0;
SELECT * FROM Students WHERE branch = 'CSE';
\`\`\`

## Chapter 2: Joins
• INNER JOIN
• LEFT JOIN
• RIGHT JOIN
• FULL OUTER JOIN

## Chapter 3: Normalization
• 1NF: Atomic values
• 2NF: No partial dependency
• 3NF: No transitive dependency
• BCNF: Every determinant is candidate key`,
    fileUrl: "/files/dbms.pdf",
    description:
      "Free comprehensive DBMS notes covering SQL, normalization, transactions, indexing, and query optimization. Includes practical examples and interview questions for engineering students.",
    uploadDate: "2024-10-08",
    reviews: [
      {
        id: "r13",
        reviewer: "Neha Agarwal",
        avatar: "NA",
        rating: 5,
        comment: "Perfect for placements! SQL examples are very practical.",
        date: "2024-10-26",
      },
      {
        id: "r14",
        reviewer: "Arjun Singh",
        avatar: "AS",
        rating: 5,
        comment: "Best free DBMS resource available.",
        date: "2024-10-21",
      },
    ],
  },
  {
    id: "8",
    title: "Fluid Mechanics & Hydraulics",
    subject: "Mechanical Engineering",
    uploader: {
      name: "Tanvi Kapoor",
      avatar: "TK",
      rating: 4.7,
    },
    price: 349,
    rating: 4.6,
    downloads: 1456,
    tags: ["Fluid Mechanics", "Hydraulics", "Bernoulli", "Flow", "Pumps"],
    preview: "/previews/fluid-mechanics.pdf",
    previewContent: `# Fluid Mechanics & Hydraulics

## Chapter 1: Fluid Properties

### Density (ρ)
ρ = mass / volume (kg/m³)

### Specific Gravity (SG)
SG = ρ_fluid / ρ_water

### Viscosity (μ)
Dynamic viscosity: τ = μ (du/dy)
Kinematic viscosity: ν = μ/ρ

## Chapter 2: Fluid Statics

### Pressure
P = ρgh

### Pascal's Law
Pressure applied to confined fluid is transmitted equally in all directions

### Buoyancy
F_b = ρ_fluid × V_displaced × g

## Chapter 3: Bernoulli's Equation

P₁/ρg + v₁²/2g + z₁ = P₂/ρg + v₂²/2g + z₂

Where:
• P = Pressure
• v = Velocity
• z = Elevation
• ρ = Density
• g = Gravity

## Chapter 4: Flow Measurement
• Venturimeter
• Orifice meter
• Pitot tube`,
    fileUrl: "/files/fluid-mechanics.pdf",
    description:
      "Complete fluid mechanics and hydraulics notes for mechanical and civil engineering. Covers fluid properties, statics, dynamics, Bernoulli's equation, flow measurement, and pumps.",
    uploadDate: "2024-10-05",
    reviews: [
      {
        id: "r15",
        reviewer: "Harsh Agarwal",
        avatar: "HA",
        rating: 5,
        comment: "Excellent notes with clear derivations!",
        date: "2024-10-24",
      },
      {
        id: "r16",
        reviewer: "Priyanka Jain",
        avatar: "PJ",
        rating: 4,
        comment: "Good coverage of all topics.",
        date: "2024-10-18",
      },
    ],
  },
  {
    id: "9",
    title: "Operating Systems - Concepts & Implementation",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Deepak Verma",
      avatar: "DV",
      rating: 4.9,
    },
    price: 449,
    rating: 4.8,
    downloads: 2567,
    tags: ["OS", "Processes", "Threads", "Memory", "Scheduling", "Deadlock"],
    preview: "/previews/os.pdf",
    previewContent: `# Operating Systems

## Chapter 1: Process Management

### Process States
• New
• Ready
• Running
• Waiting
• Terminated

### Process Control Block (PCB)
Contains:
• Process ID
• Program Counter
• CPU Registers
• Memory Management Info
• I/O Status

## Chapter 2: CPU Scheduling

### FCFS (First Come First Serve)
Non-preemptive, simple but may cause convoy effect

### SJF (Shortest Job First)
Optimal average waiting time

### Round Robin
Time quantum based, preemptive

### Priority Scheduling
Each process has priority value

## Chapter 3: Deadlock

### Necessary Conditions
1. Mutual Exclusion
2. Hold and Wait
3. No Preemption
4. Circular Wait

### Banker's Algorithm
Deadlock avoidance algorithm

## Chapter 4: Memory Management
• Paging
• Segmentation
• Virtual Memory`,
    fileUrl: "/files/operating-systems.pdf",
    description:
      "Comprehensive OS notes covering processes, threads, CPU scheduling, memory management, deadlock, file systems, and synchronization. Includes algorithms and implementation details for CSE students.",
    uploadDate: "2024-10-01",
    reviews: [
      {
        id: "r17",
        reviewer: "Sneha Kapoor",
        avatar: "SK",
        rating: 5,
        comment: "Best OS notes for interviews and exams!",
        date: "2024-10-22",
      },
      {
        id: "r18",
        reviewer: "Vikram Joshi",
        avatar: "VJ",
        rating: 5,
        comment: "Algorithms explained very clearly.",
        date: "2024-10-19",
      },
    ],
  },
  {
    id: "10",
    title: "Control Systems Engineering",
    subject: "Electrical Engineering",
    uploader: {
      name: "Nisha Sharma",
      avatar: "NS",
      rating: 4.8,
    },
    price: 399,
    rating: 4.7,
    downloads: 1234,
    tags: ["Control Systems", "Transfer Function", "Stability", "PID", "GATE"],
    preview: "/previews/control-systems.pdf",
    previewContent: `# Control Systems Engineering

## Chapter 1: Introduction

### Open Loop vs Closed Loop
**Open Loop:**
• No feedback
• Less accurate
• Simple design

**Closed Loop:**
• Feedback present
• More accurate
• Complex design

## Chapter 2: Transfer Function

### Definition
G(s) = Y(s) / X(s)

### Block Diagram Reduction
• Series: G(s) = G₁(s) × G₂(s)
• Parallel: G(s) = G₁(s) + G₂(s)
• Feedback: G(s) = G₁(s) / (1 + G₁(s)H(s))

## Chapter 3: Stability Analysis

### Routh-Hurwitz Criterion
System is stable if all elements in first column of Routh array are positive

### Nyquist Criterion
Based on frequency response

### Bode Plot
• Magnitude plot
• Phase plot

## Chapter 4: PID Controller
• P: Proportional
• I: Integral
• D: Derivative

Transfer Function: G_c(s) = K_p + K_i/s + K_d s`,
    fileUrl: "/files/control-systems.pdf",
    description:
      "Complete control systems notes for electrical and electronics engineering. Covers transfer functions, stability analysis, time and frequency response, PID controllers, and state space analysis.",
    uploadDate: "2024-09-28",
    reviews: [
      {
        id: "r19",
        reviewer: "Amit Patel",
        avatar: "AP",
        rating: 5,
        comment: "Excellent notes for GATE preparation!",
        date: "2024-10-20",
      },
      {
        id: "r20",
        reviewer: "Shreya Das",
        avatar: "SD",
        rating: 4,
        comment: "Well-structured with good examples.",
        date: "2024-10-15",
      },
    ],
  },
  {
    id: "11",
    title: "Computer Networks - Complete Guide",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Sanjay Kumar",
      avatar: "SK",
      rating: 4.9,
    },
    price: 549,
    rating: 4.9,
    downloads: 2890,
    tags: ["Networks", "TCP/IP", "OSI", "Routing", "Protocols"],
    preview: "/previews/networks.pdf",
    previewContent: `# Computer Networks

## Chapter 1: OSI Model

### 7 Layers
1. Physical Layer
2. Data Link Layer
3. Network Layer
4. Transport Layer
5. Session Layer
6. Presentation Layer
7. Application Layer

## Chapter 2: TCP/IP Model

### 4 Layers
1. Network Access Layer
2. Internet Layer
3. Transport Layer
4. Application Layer

## Chapter 3: IP Addressing

### IPv4
32-bit address
Example: 192.168.1.1

### Subnetting
CIDR Notation: 192.168.1.0/24

### Classes
• Class A: 0.0.0.0 to 127.255.255.255
• Class B: 128.0.0.0 to 191.255.255.255
• Class C: 192.0.0.0 to 223.255.255.255

## Chapter 4: Protocols
• HTTP/HTTPS
• FTP
• SMTP
• DNS
• DHCP`,
    fileUrl: "/files/networks.pdf",
    description:
      "Comprehensive computer networks notes covering OSI model, TCP/IP, routing algorithms, network security, and protocols. Perfect for CSE students and placement preparation.",
    uploadDate: "2024-09-25",
    reviews: [
      {
        id: "r21",
        reviewer: "Ravi Malhotra",
        avatar: "RM",
        rating: 5,
        comment: "Best networks notes! Helped me in interviews.",
        date: "2024-10-17",
      },
      {
        id: "r22",
        reviewer: "Anjali Singh",
        avatar: "AS",
        rating: 5,
        comment: "Very comprehensive and well-organized.",
        date: "2024-10-12",
      },
    ],
  },
  {
    id: "12",
    title: "Engineering Mathematics - Advanced Topics",
    subject: "Computer Science & Engineering",
    uploader: {
      name: "Vikram Bose",
      avatar: "VB",
      rating: 4.8,
    },
    price: 0,
    rating: 4.7,
    downloads: 3567,
    tags: ["Mathematics", "Calculus", "Linear Algebra", "Probability", "GATE"],
    preview: "/previews/engg-math.pdf",
    previewContent: `# Engineering Mathematics

## Chapter 1: Linear Algebra

### Matrices
**Determinant:**
For 2×2: |A| = ad - bc

**Inverse:**
A⁻¹ = (1/|A|) × adj(A)

### Eigenvalues & Eigenvectors
Av = λv

Characteristic equation: |A - λI| = 0

## Chapter 2: Calculus

### Differentiation
d/dx(xⁿ) = nxⁿ⁻¹
d/dx(eˣ) = eˣ
d/dx(sin x) = cos x

### Integration
∫xⁿ dx = xⁿ⁺¹/(n+1) + C
∫eˣ dx = eˣ + C
∫sin x dx = -cos x + C

## Chapter 3: Probability

### Basic Probability
P(A ∪ B) = P(A) + P(B) - P(A ∩ B)

### Bayes' Theorem
P(A|B) = P(B|A)P(A) / P(B)

### Distributions
• Normal Distribution
• Binomial Distribution
• Poisson Distribution`,
    fileUrl: "/files/engineering-math.pdf",
    description:
      "Free comprehensive engineering mathematics notes covering linear algebra, calculus, differential equations, probability, and statistics. Essential for all engineering branches and GATE preparation.",
    uploadDate: "2024-09-20",
    reviews: [
      {
        id: "r23",
        reviewer: "Meera Krishnan",
        avatar: "MK",
        rating: 5,
        comment: "Excellent free resource for engineering math!",
        date: "2024-10-16",
      },
      {
        id: "r24",
        reviewer: "Karthik Menon",
        avatar: "KM",
        rating: 4,
        comment: "Very helpful for GATE preparation.",
        date: "2024-10-11",
      },
    ],
  },
];

// Trending notes (subset of all notes)
export const trendingNotes = sampleNotes.slice(0, 3);

// Top rated notes (sorted by rating)
export const topRatedNotes = [...sampleNotes].sort(
  (a, b) => b.rating - a.rating
).slice(0, 3);
